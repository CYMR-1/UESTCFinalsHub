import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';

/**
 * 零依赖内存环境模拟：为 idb v8、localStorage、BroadcastChannel、window/storage 与 navigator.storage 提供测试桩。
 */

function deepClone<T>(value: T): T {
  return value === undefined ? value : structuredClone(value);
}

class FakeEventTarget {
  private listeners = new Map<string, Set<(event: unknown) => void>>();

  addEventListener(type: string, listener: (event: unknown) => void): void {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: (event: unknown) => void): void {
    this.listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event: { type: string } & Record<string, unknown>): boolean {
    const set = this.listeners.get(event.type);
    if (!set) return true;
    for (const listener of Array.from(set)) {
      listener(event);
    }
    return true;
  }

  listenerCount(type: string): number {
    return this.listeners.get(type)?.size ?? 0;
  }
}

class FakeDOMStringList {
  [index: number]: string;
  private items: string[];

  constructor(items: string[] = []) {
    this.items = [...items];
    this.syncIndices();
  }

  private syncIndices(): void {
    for (let i = 0; i < this.items.length; i += 1) {
      this[i] = this.items[i] as string;
    }
  }

  get length(): number {
    return this.items.length;
  }

  item(index: number): string | null {
    return this.items[index] ?? null;
  }

  contains(name: string): boolean {
    return this.items.includes(name);
  }

  add(name: string): void {
    if (!this.items.includes(name)) {
      this.items.push(name);
      this.syncIndices();
    }
  }

  [Symbol.iterator](): Iterator<string> {
    return this.items[Symbol.iterator]();
  }
}

class FakeIDBRequest extends FakeEventTarget {
  result: unknown = undefined;
  error: Error | null = null;
  transaction: FakeIDBTransaction | null = null;
  onsuccess: ((event: unknown) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  onupgradeneeded: ((event: unknown) => void) | null = null;

  succeed(value: unknown): void {
    this.result = value;
    const event = { type: 'success', target: this };
    this.onsuccess?.(event);
    this.dispatchEvent(event);
  }

  fail(err: Error): void {
    this.error = err;
    const event = { type: 'error', target: this };
    this.onerror?.(event);
    this.dispatchEvent(event);
  }
}

class FakeIDBIndex {}
class FakeIDBCursor {}

interface FakeStoreSpec {
  keyPath: string;
  data: Map<string, Record<string, unknown>>;
}

interface FakeDatabaseBacking {
  version: number;
  stores: Map<string, FakeStoreSpec>;
}

const fakeDbRegistry = new Map<string, FakeDatabaseBacking>();
let failOpenError: Error | null = null;
let failOperationError: Error | null = null;

class FakeIDBObjectStore {
  private spec: FakeStoreSpec;
  private tx: FakeIDBTransaction;

  constructor(spec: FakeStoreSpec, tx: FakeIDBTransaction) {
    this.spec = spec;
    this.tx = tx;
  }

  get(key: string): FakeIDBRequest {
    const req = new FakeIDBRequest();
    req.transaction = this.tx;
    queueMicrotask(() => {
      if (failOperationError) {
        req.fail(failOperationError);
        // idb 仅对写操作监听 tx.done；读失败只拒绝当前请求，避免产生未捕获的 tx.done 拒绝
        this.tx.completeSoon();
        return;
      }
      const value = this.spec.data.get(key);
      req.succeed(value ? deepClone(value) : undefined);
      this.tx.completeSoon();
    });
    return req;
  }

  getAll(): FakeIDBRequest {
    const req = new FakeIDBRequest();
    req.transaction = this.tx;
    queueMicrotask(() => {
      if (failOperationError) {
        req.fail(failOperationError);
        this.tx.completeSoon();
        return;
      }
      const values = Array.from(this.spec.data.values()).map((row) =>
        deepClone(row),
      );
      req.succeed(values);
      this.tx.completeSoon();
    });
    return req;
  }

  put(value: Record<string, unknown>): FakeIDBRequest {
    const req = new FakeIDBRequest();
    req.transaction = this.tx;
    queueMicrotask(() => {
      if (failOperationError) {
        req.fail(failOperationError);
        this.tx.finishWithError(failOperationError);
        return;
      }
      const key = String(value[this.spec.keyPath]);
      this.spec.data.set(key, deepClone(value));
      req.succeed(key);
      this.tx.completeSoon();
    });
    return req;
  }

  delete(key: string): FakeIDBRequest {
    const req = new FakeIDBRequest();
    req.transaction = this.tx;
    queueMicrotask(() => {
      if (failOperationError) {
        req.fail(failOperationError);
        this.tx.finishWithError(failOperationError);
        return;
      }
      this.spec.data.delete(key);
      req.succeed(undefined);
      this.tx.completeSoon();
    });
    return req;
  }

  clear(): FakeIDBRequest {
    const req = new FakeIDBRequest();
    req.transaction = this.tx;
    queueMicrotask(() => {
      if (failOperationError) {
        req.fail(failOperationError);
        this.tx.finishWithError(failOperationError);
        return;
      }
      this.spec.data.clear();
      req.succeed(undefined);
      this.tx.completeSoon();
    });
    return req;
  }
}

class FakeIDBTransaction extends FakeEventTarget {
  error: Error | null = null;
  objectStoreNames: FakeDOMStringList;
  private db: FakeIDBDatabase;
  private finished = false;
  private scheduled = false;

  constructor(db: FakeIDBDatabase, storeNames: string[]) {
    super();
    this.db = db;
    this.objectStoreNames = new FakeDOMStringList(storeNames);
  }

  objectStore(name: string): FakeIDBObjectStore {
    const spec = this.db.backing.stores.get(name);
    if (!spec) {
      throw new Error(`ObjectStore not found: ${name}`);
    }
    return new FakeIDBObjectStore(spec, this);
  }

  completeSoon(): void {
    if (this.finished || this.scheduled) return;
    this.scheduled = true;
    queueMicrotask(() => {
      if (this.finished) return;
      this.finished = true;
      this.dispatchEvent({ type: 'complete', target: this });
    });
  }

  finishWithError(err: Error): void {
    if (this.finished) return;
    this.finished = true;
    this.error = err;
    this.dispatchEvent({ type: 'error', target: this });
  }
}

class FakeIDBDatabase extends FakeEventTarget {
  backing: FakeDatabaseBacking;
  objectStoreNames: FakeDOMStringList;

  constructor(backing: FakeDatabaseBacking) {
    super();
    this.backing = backing;
    this.objectStoreNames = new FakeDOMStringList(
      Array.from(backing.stores.keys()),
    );
  }

  createObjectStore(
    name: string,
    options?: IDBObjectStoreParameters,
  ): FakeIDBObjectStore {
    if (this.backing.stores.has(name)) {
      throw new Error(`ConstraintError: store ${name} already exists`);
    }
    const spec: FakeStoreSpec = {
      keyPath:
        typeof options?.keyPath === 'string' ? options.keyPath : 'id',
      data: new Map(),
    };
    this.backing.stores.set(name, spec);
    this.objectStoreNames.add(name);
    return new FakeIDBObjectStore(spec, new FakeIDBTransaction(this, [name]));
  }

  transaction(
    storeNames: string | string[],
    _mode?: IDBTransactionMode,
  ): FakeIDBTransaction {
    const list = Array.isArray(storeNames) ? storeNames : [storeNames];
    return new FakeIDBTransaction(this, list);
  }

  close(): void {
    // 内存数据库无需释放底层句柄
  }
}

const fakeIndexedDB = {
  open(name: string, version = 1): FakeIDBRequest {
    const req = new FakeIDBRequest();
    queueMicrotask(() => {
      if (failOpenError) {
        req.fail(failOpenError);
        return;
      }
      let backing = fakeDbRegistry.get(name);
      const isNew = !backing;
      if (!backing) {
        backing = { version: 0, stores: new Map() };
        fakeDbRegistry.set(name, backing);
      }
      const oldVersion = backing.version;
      const db = new FakeIDBDatabase(backing);
      req.result = db;
      if (isNew || version > oldVersion) {
        const tx = new FakeIDBTransaction(
          db,
          Array.from(backing.stores.keys()),
        );
        req.transaction = tx;
        backing.version = version;
        const event = {
          type: 'upgradeneeded',
          oldVersion,
          newVersion: version,
          target: req,
        };
        req.onupgradeneeded?.(event);
        req.dispatchEvent(event);
      }
      req.succeed(db);
    });
    return req;
  },
};

class FakeLocalStorage {
  private map = new Map<string, string>();
  public writeLog: Array<{ key: string; value: string }> = [];

  get length(): number {
    return this.map.size;
  }

  clear(): void {
    this.map.clear();
    this.writeLog = [];
  }

  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) ?? null) : null;
  }

  setItem(key: string, value: string): void {
    const str = String(value);
    this.map.set(key, str);
    this.writeLog.push({ key, value: str });
  }

  removeItem(key: string): void {
    this.map.delete(key);
  }

  key(index: number): string | null {
    return Array.from(this.map.keys())[index] ?? null;
  }
}

const channelRegistry = new Map<string, Set<FakeBroadcastChannel>>();

class FakeBroadcastChannel extends FakeEventTarget {
  name: string;
  closed = false;

  constructor(name: string) {
    super();
    this.name = name;
    let peers = channelRegistry.get(name);
    if (!peers) {
      peers = new Set();
      channelRegistry.set(name, peers);
    }
    peers.add(this);
  }

  postMessage(data: unknown): void {
    if (this.closed) {
      throw new Error('BroadcastChannel is closed');
    }
    const peers = channelRegistry.get(this.name);
    if (!peers) return;
    for (const peer of Array.from(peers)) {
      if (peer === this || peer.closed) continue;
      peer.dispatchEvent({ type: 'message', data: deepClone(data) });
    }
  }

  /** 模拟当前实例收到一条消息（用于验证自身 senderId 回声过滤） */
  deliverSelfEcho(data: unknown): void {
    this.dispatchEvent({ type: 'message', data: deepClone(data) });
  }

  close(): void {
    this.closed = true;
    channelRegistry.get(this.name)?.delete(this);
  }
}

class FakeWindow extends FakeEventTarget {
  localStorage: FakeLocalStorage;
  indexedDB: typeof fakeIndexedDB | undefined;
  BroadcastChannel: typeof FakeBroadcastChannel | undefined;

  constructor(localStorage: FakeLocalStorage) {
    super();
    this.localStorage = localStorage;
    this.indexedDB = fakeIndexedDB;
    this.BroadcastChannel = FakeBroadcastChannel;
  }

  dispatchStorageEvent(
    key: string | null,
    newValue: string | null,
    oldValue: string | null = null,
  ): void {
    this.dispatchEvent({
      type: 'storage',
      key,
      newValue,
      oldValue,
    });
  }
}

// 在导入存储模块前挂载 idb v8 依赖的全局构造函数
const globalAny = globalThis as Record<string, unknown>;
globalAny.IDBIndex = FakeIDBIndex;
globalAny.IDBObjectStore = FakeIDBObjectStore;
globalAny.IDBCursor = FakeIDBCursor;
globalAny.IDBDatabase = FakeIDBDatabase;
globalAny.IDBTransaction = FakeIDBTransaction;
globalAny.IDBRequest = FakeIDBRequest;
globalAny.indexedDB = fakeIndexedDB;

const fakeStorage = new FakeLocalStorage();
const fakeWindow = new FakeWindow(fakeStorage);
globalAny.window = fakeWindow;

// 动态导入被测模块（确保全局桩已完成挂载）
const dbModule = await import('../src/storage/db');
const syncModule = await import('../src/storage/sync');
const backupModule = await import('../src/storage/backup');

const {
  DB_NAME,
  DB_SCHEMA_VERSION,
  FALLBACK_PROGRESS_KEY,
  FALLBACK_SETTINGS_KEY,
  clearSubjectProgress,
  getHubDb,
  isUsingFallbackStorage,
  readAllAppSettings,
  readAllSubjectProgress,
  readAppSetting,
  readSubjectProgress,
  requestPersistentStorage,
  resetHubDbForTests,
  upgradeHubDbSchema,
  writeAppSetting,
  writeSubjectProgress,
} = dbModule;

const {
  PROGRESS_SYNC_CHANNEL,
  SYNC_PING_STORAGE_KEY,
  broadcastProgressSync,
  getSyncSenderId,
  mergeProgressRecord,
  resetSyncStateForTests,
  subscribeProgressSync,
} = syncModule;

const { exportBackup, importBackup, migrateBackupPayload } = backupModule;

function seedIdbRecord(
  storeName: 'subjectProgress' | 'appSettings',
  key: string,
  value: Record<string, unknown>,
): void {
  let backing = fakeDbRegistry.get(DB_NAME);
  if (!backing) {
    backing = {
      version: DB_SCHEMA_VERSION,
      stores: new Map([
        ['subjectProgress', { keyPath: 'subjectId', data: new Map() }],
        ['appSettings', { keyPath: 'key', data: new Map() }],
      ]),
    };
    fakeDbRegistry.set(DB_NAME, backing);
  }
  const spec = backing.stores.get(storeName);
  assert.ok(spec, `store ${storeName} should exist`);
  spec.data.set(key, deepClone(value));
}

function setNavigatorStorage(value: unknown): void {
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    writable: true,
    value: value === undefined ? undefined : { storage: value },
  });
}

beforeEach(() => {
  resetHubDbForTests();
  resetSyncStateForTests();
  fakeDbRegistry.clear();
  channelRegistry.clear();
  fakeStorage.clear();
  failOpenError = null;
  failOperationError = null;
  fakeWindow.indexedDB = fakeIndexedDB;
  fakeWindow.BroadcastChannel = FakeBroadcastChannel;
  globalAny.indexedDB = fakeIndexedDB;
  globalAny.window = fakeWindow;
  setNavigatorStorage(undefined);
});

describe('upgradeHubDbSchema', () => {
  it('从 v0 升级至 DB_SCHEMA_VERSION 正确建表且重复调用幂等', () => {
    const created: Array<{ name: string; options?: IDBObjectStoreParameters }> =
      [];
    const storeNames = new Set<string>();
    const stubDb = {
      objectStoreNames: {
        contains: (name: string) => storeNames.has(name),
      },
      createObjectStore: (
        name: string,
        options?: IDBObjectStoreParameters,
      ) => {
        assert.ok(!storeNames.has(name), `表 ${name} 不应被重复创建`);
        storeNames.add(name);
        created.push({ name, options });
      },
    };

    upgradeHubDbSchema(stubDb, 0);
    assert.deepEqual(created, [
      { name: 'subjectProgress', options: { keyPath: 'subjectId' } },
      { name: 'appSettings', options: { keyPath: 'key' } },
    ]);

    // 对 v0 与当前版本重复调用均应幂等
    upgradeHubDbSchema(stubDb, 0);
    upgradeHubDbSchema(stubDb, DB_SCHEMA_VERSION);
    assert.equal(created.length, 2);
  });
});

describe('IndexedDB 单主存储、一次性迁移与降级路径', () => {
  it('健康模式下仅走 IndexedDB 读写，不写入也不合并 localStorage 降级键', async () => {
    await writeSubjectProgress({
      subjectId: 'data-security',
      masteredIds: ['kp01', 'kp01'],
      wrongIds: ['q01'],
      lastActiveKpId: 'kp01',
      updatedAt: 1000,
    });
    await writeAppSetting('lastSubject', 'data-security');

    assert.equal(isUsingFallbackStorage(), false);
    assert.equal(fakeStorage.getItem(FALLBACK_PROGRESS_KEY), null);
    assert.equal(fakeStorage.getItem(FALLBACK_SETTINGS_KEY), null);

    // 模拟数据库已打开后向降级键塞入伪造数据，正常路径不得再做双源合并
    fakeStorage.setItem(
      FALLBACK_PROGRESS_KEY,
      JSON.stringify({
        'data-security': {
          subjectId: 'data-security',
          masteredIds: ['kp99'],
          wrongIds: [],
          lastActiveKpId: 'kp99',
          updatedAt: 99999,
        },
        ghost: {
          subjectId: 'ghost',
          masteredIds: ['kp01'],
          wrongIds: [],
          lastActiveKpId: 'kp01',
          updatedAt: 99999,
        },
      }),
    );

    const single = await readSubjectProgress('data-security');
    assert.deepEqual(single.masteredIds, ['kp01']);
    assert.equal(single.lastActiveKpId, 'kp01');

    const all = await readAllSubjectProgress();
    assert.deepEqual(Object.keys(all), ['data-security']);
    assert.equal(await readAppSetting('lastSubject'), 'data-security');
  });

  it('首次健康打开 IndexedDB 时一次性迁移降级键并按 updatedAt 合并后清除降级键', async () => {
    // 预置 IDB 已有记录（data-security 较旧，netsec-attack 较新）
    seedIdbRecord('subjectProgress', 'data-security', {
      subjectId: 'data-security',
      masteredIds: ['kp01'],
      wrongIds: [],
      lastActiveKpId: 'kp01',
      updatedAt: 100,
    });
    seedIdbRecord('subjectProgress', 'netsec-attack', {
      subjectId: 'netsec-attack',
      masteredIds: ['kp02'],
      wrongIds: [],
      lastActiveKpId: 'kp02',
      updatedAt: 500,
    });
    seedIdbRecord('appSettings', 'themeNote', {
      key: 'themeNote',
      value: 'idb-old',
      updatedAt: 100,
    });
    seedIdbRecord('appSettings', 'keepNewer', {
      key: 'keepNewer',
      value: 'idb-new',
      updatedAt: 800,
    });

    // 预置历史 localStorage 降级数据
    fakeStorage.setItem(
      FALLBACK_PROGRESS_KEY,
      JSON.stringify({
        'data-security': {
          subjectId: 'data-security',
          masteredIds: ['kp01', 'kp03'],
          wrongIds: ['q02'],
          lastActiveKpId: 'kp03',
          updatedAt: 300,
        },
        'netsec-attack': {
          subjectId: 'netsec-attack',
          masteredIds: ['stale'],
          wrongIds: [],
          lastActiveKpId: 'stale',
          updatedAt: 200,
        },
        'xi-thought': {
          subjectId: 'xi-thought',
          masteredIds: ['kp05'],
          wrongIds: [],
          lastActiveKpId: 'kp05',
          updatedAt: 400,
        },
      }),
    );
    fakeStorage.setItem(
      FALLBACK_SETTINGS_KEY,
      JSON.stringify({
        themeNote: { key: 'themeNote', value: 'fallback-new', updatedAt: 250 },
        keepNewer: { key: 'keepNewer', value: 'fallback-old', updatedAt: 150 },
        onlyFallback: { key: 'onlyFallback', value: true, updatedAt: 300 },
      }),
    );

    const db = await getHubDb();
    assert.ok(db);
    assert.equal(isUsingFallbackStorage(), false);

    // 迁移成功后降级键必须被清除
    assert.equal(fakeStorage.getItem(FALLBACK_PROGRESS_KEY), null);
    assert.equal(fakeStorage.getItem(FALLBACK_SETTINGS_KEY), null);

    const allProgress = await readAllSubjectProgress();
    assert.deepEqual(allProgress['data-security']?.masteredIds, ['kp01', 'kp03']);
    assert.deepEqual(allProgress['netsec-attack']?.masteredIds, ['kp02']);
    assert.deepEqual(allProgress['xi-thought']?.masteredIds, ['kp05']);

    const allSettings = await readAllAppSettings();
    assert.equal(allSettings.themeNote, 'fallback-new');
    assert.equal(allSettings.keepNewer, 'idb-new');
    assert.equal(allSettings.onlyFallback, true);
  });

  it('IndexedDB 不可用时切换纯 localStorage 降级读写与清理', async () => {
    fakeWindow.indexedDB = undefined;

    await writeSubjectProgress({
      subjectId: 'network-programming',
      masteredIds: ['kp01'],
      wrongIds: ['q03'],
      lastActiveKpId: 'kp01',
      updatedAt: 1200,
    });
    await writeAppSetting('density', 'compact');

    assert.equal(isUsingFallbackStorage(), true);
    assert.ok(fakeStorage.getItem(FALLBACK_PROGRESS_KEY));
    assert.ok(fakeStorage.getItem(FALLBACK_SETTINGS_KEY));

    const record = await readSubjectProgress('network-programming');
    assert.deepEqual(record.masteredIds, ['kp01']);
    assert.equal(await readAppSetting('density'), 'compact');

    await clearSubjectProgress('network-programming');
    const afterClear = await readAllSubjectProgress();
    assert.deepEqual(afterClear, {});
  });

  it('IndexedDB 打开后运行期抛错时自动回退 localStorage 并标记降级模式', async () => {
    const db = await getHubDb();
    assert.ok(db);
    assert.equal(isUsingFallbackStorage(), false);

    failOperationError = new Error('QuotaExceededError');
    await writeSubjectProgress({
      subjectId: 'data-security',
      masteredIds: ['kp07'],
      wrongIds: [],
      lastActiveKpId: 'kp07',
      updatedAt: 1500,
    });

    assert.equal(isUsingFallbackStorage(), true);
    const loaded = await readSubjectProgress('data-security');
    assert.deepEqual(loaded.masteredIds, ['kp07']);
  });

  it('降级模式且存在 BroadcastChannel 时同时发送 storage ping 并按 nonce 去重', async () => {
    fakeWindow.indexedDB = undefined;
    await readAllSubjectProgress();
    assert.equal(isUsingFallbackStorage(), true);

    const events: unknown[] = [];
    const unsubscribe = subscribeProgressSync((evt) => {
      events.push(evt);
    });

    broadcastProgressSync({
      type: 'subject-updated',
      subjectId: 'data-security',
      updatedAt: 900,
    });
    assert.ok(fakeStorage.getItem(SYNC_PING_STORAGE_KEY));

    const otherTab = new FakeBroadcastChannel(PROGRESS_SYNC_CHANNEL);
    const dupEnvelope = {
      type: 'subject-updated',
      subjectId: 'netsec-attack',
      updatedAt: 950,
      senderId: 'peer-dual',
      nonce: 'dup-1',
    };
    otherTab.postMessage(dupEnvelope);
    fakeWindow.dispatchStorageEvent(
      SYNC_PING_STORAGE_KEY,
      JSON.stringify(dupEnvelope),
    );

    assert.equal(events.length, 1);
    assert.deepEqual(events[0], {
      type: 'subject-updated',
      subjectId: 'netsec-attack',
      updatedAt: 950,
    });

    unsubscribe();
    otherTab.close();
  });
});

describe('备份导出、版本迁移与导入校验', () => {
  it('支持全量与单科 exportBackup，以及 merge / replace（all 与单科 scope）导入并广播事件', async () => {
    await writeSubjectProgress({
      subjectId: 'data-security',
      masteredIds: ['kp01'],
      wrongIds: ['q01'],
      lastActiveKpId: 'kp01',
      updatedAt: 100,
    });
    await writeSubjectProgress({
      subjectId: 'netsec-attack',
      masteredIds: ['kp02'],
      wrongIds: [],
      lastActiveKpId: 'kp02',
      updatedAt: 200,
    });
    await writeAppSetting('lang', 'zh-CN');

    const fullJson = await exportBackup();
    const fullParsed = JSON.parse(fullJson);
    assert.equal(fullParsed.scope, 'all');
    assert.equal(fullParsed.settings.lang, 'zh-CN');

    const singleJson = await exportBackup('data-security');
    const singleParsed = JSON.parse(singleJson);
    assert.equal(singleParsed.scope, 'data-security');
    assert.equal(singleParsed.settings, undefined);
    assert.deepEqual(Object.keys(singleParsed.progress), ['data-security']);

    // 监听另一标签页收到的 backup-imported 广播
    const peerChannel = new FakeBroadcastChannel(PROGRESS_SYNC_CHANNEL);
    const received: unknown[] = [];
    peerChannel.addEventListener('message', (evt) => {
      received.push((evt as MessageEvent<unknown>).data);
    });

    // merge 模式合并并保留其他科目
    const mergePayload = JSON.stringify({
      schemaVersion: DB_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      app: 'UESTCFinalsHub',
      scope: 'data-security',
      progress: {
        'data-security': {
          subjectId: 'data-security',
          masteredIds: ['kp03'],
          wrongIds: ['q02'],
          lastActiveKpId: 'kp03',
          updatedAt: 500,
        },
      },
    });
    const mergeResult = await importBackup(mergePayload, 'merge');
    assert.deepEqual(mergeResult.importedSubjects, ['data-security']);
    const mergedDs = await readSubjectProgress('data-security');
    assert.deepEqual(mergedDs.masteredIds, ['kp01', 'kp03']);
    assert.deepEqual(mergedDs.wrongIds, ['q01', 'q02']);
    assert.equal(mergedDs.lastActiveKpId, 'kp03');
    assert.deepEqual(
      (await readSubjectProgress('netsec-attack')).masteredIds,
      ['kp02'],
    );

    // 单科 replace 仅覆盖目标科目，不影响其他科目
    const singleReplaceResult = await importBackup(singleJson, 'replace');
    assert.equal(singleReplaceResult.mode, 'replace');
    assert.deepEqual(
      (await readSubjectProgress('data-security')).masteredIds,
      ['kp01'],
    );
    assert.deepEqual(
      (await readSubjectProgress('netsec-attack')).masteredIds,
      ['kp02'],
    );

    // 全量 replace 清除备份中不存在的旧科目
    const allReplacePayload = JSON.stringify({
      schemaVersion: DB_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      app: 'UESTCFinalsHub',
      scope: 'all',
      progress: {
        'xi-thought': {
          subjectId: 'xi-thought',
          masteredIds: ['kp10'],
          wrongIds: [],
          lastActiveKpId: 'kp10',
          updatedAt: 600,
        },
      },
      settings: { lang: 'zh' },
    });
    await importBackup(allReplacePayload, 'replace');
    const finalAll = await readAllSubjectProgress();
    assert.deepEqual(Object.keys(finalAll), ['xi-thought']);
    assert.equal(await readAppSetting('lang'), 'zh');

    assert.equal(isUsingFallbackStorage(), false);
    assert.equal(received.length, 3);
    assert.equal(
      (received[0] as { type: string; scope: string }).type,
      'backup-imported',
    );
    assert.equal(
      (received[0] as { type: string; scope: string }).scope,
      'data-security',
    );
    assert.equal(
      (received[2] as { type: string; scope: string }).scope,
      'all',
    );
    peerChannel.close();
  });

  it('migrateBackupPayload 与 importBackup 拒绝高版本、非法 JSON 与 scope 不一致备份', async () => {
    // 即使未来版本变更了字段结构，也必须先以高版本错误明确拒绝
    assert.throws(
      () =>
        migrateBackupPayload({
          schemaVersion: DB_SCHEMA_VERSION + 1,
          futureField: true,
        }),
      /高于当前应用版本/,
    );

    await assert.rejects(
      () => importBackup('{not-valid-json', 'merge'),
      /不是有效的 JSON 格式/,
    );

    await assert.rejects(
      () =>
        importBackup(
          JSON.stringify({
            schemaVersion: DB_SCHEMA_VERSION + 2,
            exportedAt: new Date().toISOString(),
            app: 'UESTCFinalsHub',
            scope: 'all',
            progress: {},
          }),
          'merge',
        ),
      /高于当前应用版本/,
    );

    await assert.rejects(
      () =>
        importBackup(
          JSON.stringify({
            schemaVersion: DB_SCHEMA_VERSION,
            exportedAt: new Date().toISOString(),
            app: 'UESTCFinalsHub',
            scope: 'data-security',
            progress: {
              'netsec-attack': {
                subjectId: 'netsec-attack',
                masteredIds: ['kp01'],
                wrongIds: [],
                lastActiveKpId: 'kp01',
                updatedAt: 100,
              },
            },
          }),
          'replace',
        ),
      /scope 与 progress 中的科目范围不一致/,
    );
  });
});

describe('多标签页同步与进度合并', () => {
  it('BroadcastChannel 跨标签接收三类事件并过滤自身 senderId 回声', () => {
    const events: unknown[] = [];
    const unsubscribe = subscribeProgressSync((evt) => {
      events.push(evt);
    });

    const otherTab = new FakeBroadcastChannel(PROGRESS_SYNC_CHANNEL);
    otherTab.postMessage({
      type: 'subject-updated',
      subjectId: 'data-security',
      updatedAt: 100,
      senderId: 'peer-tab',
      nonce: 'n1',
    });
    otherTab.postMessage({
      type: 'subject-reset',
      subjectId: 'netsec-attack',
      updatedAt: 200,
      senderId: 'peer-tab',
      nonce: 'n2',
    });
    otherTab.postMessage({
      type: 'backup-imported',
      scope: 'all',
      updatedAt: 300,
      senderId: 'peer-tab',
      nonce: 'n3',
    });
    // 自身 senderId 回声必须被过滤
    otherTab.postMessage({
      type: 'subject-updated',
      subjectId: 'should-ignore',
      updatedAt: 400,
      senderId: getSyncSenderId(),
      nonce: 'self-echo',
    });

    assert.deepEqual(events, [
      { type: 'subject-updated', subjectId: 'data-security', updatedAt: 100 },
      { type: 'subject-reset', subjectId: 'netsec-attack', updatedAt: 200 },
      { type: 'backup-imported', scope: 'all', updatedAt: 300 },
    ]);

    // 广播出去的封包必须携带当前标签页 senderId
    const observerEvents: Array<Record<string, unknown>> = [];
    otherTab.addEventListener('message', (evt) => {
      observerEvents.push(
        (evt as MessageEvent<Record<string, unknown>>).data,
      );
    });
    broadcastProgressSync({
      type: 'subject-updated',
      subjectId: 'xi-thought',
      updatedAt: 500,
    });
    assert.equal(observerEvents.length, 1);
    assert.equal(observerEvents[0]?.senderId, getSyncSenderId());
    assert.equal(observerEvents[0]?.subjectId, 'xi-thought');

    unsubscribe();
    otherTab.close();
  });

  it('BroadcastChannel 缺失时自动降级到 window storage 事件且忽略自身回声', async () => {
    fakeWindow.BroadcastChannel = undefined;

    const events: unknown[] = [];
    const unsubscribe = subscribeProgressSync((evt) => {
      events.push(evt);
    });

    // 本标签页广播应写入轻量 storage ping 键
    broadcastProgressSync({
      type: 'subject-reset',
      subjectId: 'data-security',
      updatedAt: 700,
    });
    const pingRaw = fakeStorage.getItem(SYNC_PING_STORAGE_KEY);
    assert.ok(pingRaw);
    const pingObj = JSON.parse(pingRaw);
    assert.equal(pingObj.type, 'subject-reset');
    assert.equal(pingObj.senderId, getSyncSenderId());

    // 自身回声忽略
    fakeWindow.dispatchStorageEvent(SYNC_PING_STORAGE_KEY, pingRaw);
    assert.equal(events.length, 0);

    // 另一标签页的 storage ping 正常收到
    const peerPing = JSON.stringify({
      type: 'subject-updated',
      subjectId: 'network-programming',
      updatedAt: 800,
      senderId: 'other-tab-storage',
      nonce: 's1',
    });
    fakeWindow.dispatchStorageEvent(SYNC_PING_STORAGE_KEY, peerPing);

    // 降级存储键被外部直接修改时触发 storage-changed
    fakeWindow.dispatchStorageEvent(FALLBACK_PROGRESS_KEY, '{}');

    // 导入备份在 BroadcastChannel 缺失时也应写入 backup-imported ping
    await importBackup(
      JSON.stringify({
        schemaVersion: DB_SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        app: 'UESTCFinalsHub',
        scope: 'all',
        progress: {},
      }),
      'merge',
    );
    const importPing = JSON.parse(
      fakeStorage.getItem(SYNC_PING_STORAGE_KEY) ?? '{}',
    );
    assert.equal(importPing.type, 'backup-imported');
    assert.equal(importPing.scope, 'all');

    assert.equal(events.length, 2);
    assert.deepEqual(events[0], {
      type: 'subject-updated',
      subjectId: 'network-programming',
      updatedAt: 800,
    });
    assert.equal((events[1] as { type: string }).type, 'storage-changed');

    unsubscribe();
  });

  it('mergeProgressRecord 按并集与较新 updatedAt 合并且不篡改入参', () => {
    assert.equal(mergeProgressRecord(undefined, undefined), undefined);

    const local = {
      subjectId: 'data-security',
      masteredIds: ['kp01', 'kp02'],
      wrongIds: ['q01'],
      lastActiveKpId: 'kp02',
      updatedAt: 300,
    };
    const remote = {
      subjectId: 'data-security',
      masteredIds: ['kp02', 'kp03'],
      wrongIds: ['q02'],
      lastActiveKpId: 'kp03',
      updatedAt: 200,
    };
    const localSnapshot = structuredClone(local);
    const remoteSnapshot = structuredClone(remote);

    const merged = mergeProgressRecord(local, remote);
    assert.deepEqual(merged, {
      subjectId: 'data-security',
      masteredIds: ['kp02', 'kp03', 'kp01'],
      wrongIds: ['q02', 'q01'],
      lastActiveKpId: 'kp02',
      updatedAt: 300,
    });
    assert.deepEqual(local, localSnapshot);
    assert.deepEqual(remote, remoteSnapshot);

    // 较新记录 lastActiveKpId 为 null 时保留另一侧的最近考点
    const mergedFallbackKp = mergeProgressRecord(
      { ...local, lastActiveKpId: null, updatedAt: 400 },
      remote,
    );
    assert.equal(mergedFallbackKp?.lastActiveKpId, 'kp03');
  });
});

describe('requestPersistentStorage', () => {
  it('未持久化时仅调用一次 persist 且并发调用幂等', async () => {
    let persistedCalls = 0;
    let persistCalls = 0;
    setNavigatorStorage({
      persisted: async () => {
        persistedCalls += 1;
        return false;
      },
      persist: async () => {
        persistCalls += 1;
        return true;
      },
    });

    const [r1, r2, r3] = await Promise.all([
      requestPersistentStorage(),
      requestPersistentStorage(),
      requestPersistentStorage(),
    ]);
    const r4 = await requestPersistentStorage();

    assert.deepEqual([r1, r2, r3, r4], [true, true, true, true]);
    assert.equal(persistedCalls, 1);
    assert.equal(persistCalls, 1);
  });

  it('已持久化时跳过 persist 调用', async () => {
    let persistCalls = 0;
    setNavigatorStorage({
      persisted: async () => true,
      persist: async () => {
        persistCalls += 1;
        return false;
      },
    });

    assert.equal(await requestPersistentStorage(), true);
    assert.equal(persistCalls, 0);
  });

  it('环境不支持或 API 抛错时静默返回 false', async () => {
    setNavigatorStorage(undefined);
    assert.equal(await requestPersistentStorage(), false);

    resetHubDbForTests();
    setNavigatorStorage({
      persisted: async () => {
        throw new Error('SecurityError');
      },
      persist: async () => true,
    });
    assert.equal(await requestPersistentStorage(), false);
  });
});
