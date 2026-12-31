import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FlaskConical } from 'lucide-react';
import { EASE_ENTER } from '@/lib/motion';
import { StatusBanner, labCardClass, terminalBoxStyle } from './shared';

interface MacbTimes {
  c: string;
  m: string;
  e: string;
  a: string;
}

interface LogEntry {
  lsn: string;
  prevLsn: string;
  phase: string;
  redo: string;
  undo: string;
  status: 'COMMITTED' | 'ROLLED_BACK';
}

interface NtfsDemoState {
  fileName: string;
  volume: string;
  mftNum: number;
  lsn: number;
  checkpointLsn: number;
  clockMs: number;
  disableLastAccess: boolean;
  si: MacbTimes;
  fn: MacbTimes;
  changed: Partial<Record<'si_c' | 'si_m' | 'si_e' | 'si_a' | 'fn_c' | 'fn_m' | 'fn_e' | 'fn_a', boolean>>;
  lastAction: string;
  crashInfo: string | null;
  logs: LogEntry[];
  actionTick: number;
}

interface ForensicAlert {
  level: 'danger' | 'warn' | 'info' | 'ok';
  title: string;
  desc: string;
}

type NtfsAction =
  | 'reset'
  | 'toggleReg'
  | 'modify'
  | 'access'
  | 'moveSame'
  | 'copyUsb'
  | 'rename'
  | 'timestomp'
  | 'crash';

function formatDemoTs(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatLsnHex(n: number): string {
  return `0x${n.toString(16).toUpperCase().padStart(8, '0')}`;
}

function createInitialNtfsDemo(): NtfsDemoState {
  const t0 = new Date(2026, 2, 16, 9, 0, 0).getTime();
  const fmt0 = formatDemoTs(t0);
  return {
    fileName: '机密图纸.dwg',
    volume: 'C:\\机械厂研发部\\',
    mftNum: 41335,
    lsn: 0x011fa428,
    checkpointLsn: 0x011fa400,
    clockMs: t0,
    disableLastAccess: false,
    si: { c: fmt0, m: fmt0, e: fmt0, a: fmt0 },
    fn: { c: fmt0, m: fmt0, e: fmt0, a: fmt0 },
    changed: {},
    lastAction: '初始状态：在 C:\\机械厂研发部\\ 新建文件，10H 与 30H 全部时间戳相等（C = M = E = A）。',
    crashInfo: null,
    actionTick: 0,
    logs: [
      {
        lsn: '0x011FA410',
        prevLsn: '0x011FA400',
        phase: '阶段 1 · 文件事务',
        redo: 'SetBitsInNonresidentBitMap',
        undo: 'ClearBitsInNonresidentBitMap',
        status: 'COMMITTED',
      },
      {
        lsn: '0x011FA428',
        prevLsn: '0x011FA410',
        phase: '阶段 2 · $MFT 事务',
        redo: 'InitializeFileRecordSegment',
        undo: 'DeallocateFileRecordSegment',
        status: 'COMMITTED',
      },
    ],
  };
}

/** 实时取证引擎判定（严格复刻基线规则与文案） */
function evaluateNtfsForensics(d: NtfsDemoState): ForensicAlert[] {
  const alerts: ForensicAlert[] = [];
  if (d.si.c < d.fn.c) {
    alerts.push({
      level: 'danger',
      title: '检测到 Timestomp 反取证篡改（SI 早于 FN）',
      desc: `10H 创建时间（${d.si.c}）早于内核维护的 30H 创建时间（${d.fn.c}）。攻击者工具篡改了 10H，但未同步修改 30H 与父目录 $I30。`,
    });
  }
  if (d.si.m < d.si.c) {
    alerts.push({
      level: 'warn',
      title: '检测到跨卷复制 / 移动特征（M 早于 C）',
      desc: `10H 修改时间（${d.si.m}）早于创建时间（${d.si.c}），说明文件内容继承自源盘，本文件是通过复制/跨分区移动产生的副本（对应课件机械厂 U 盘案）。`,
    });
  }
  if (d.crashInfo) {
    alerts.push({
      level: 'info',
      title: '$LogFile 崩溃一致性恢复已完成（Redo / Undo）',
      desc: d.crashInfo,
    });
  }
  if (alerts.length === 0) {
    if (d.si.c === d.si.m && d.si.m === d.si.e && d.si.e === d.si.a && d.si.c === d.fn.c) {
      alerts.push({
        level: 'ok',
        title: '原始新建文件（M 等于 C，10H 与 30H 一致）',
        desc: '文件创建后未被修改、复制或篡改，属于干净的原始时间轴基线。',
      });
    } else {
      alerts.push({
        level: 'ok',
        title: '正常卷内演变（M ≥ C 且 10H 与 30H 符合内核规律）',
        desc: '未发现 M 早于 C 的跨卷复制痕迹，也未发现 10H 早于 30H 的时间戳伪造矛盾。',
      });
    }
  }
  return alerts;
}

/** 根据文件操作动作纯函数推进沙盒状态 */
function reduceNtfsAction(prev: NtfsDemoState, action: NtfsAction): NtfsDemoState {
  if (action === 'reset') {
    return createInitialNtfsDemo();
  }

  let lsn = prev.lsn;
  const logs = [...prev.logs];
  const pushLog = (
    phase: string,
    redo: string,
    undo: string,
    status: 'COMMITTED' | 'ROLLED_BACK' = 'COMMITTED',
  ) => {
    const prevLsn = formatLsnHex(lsn);
    lsn += 0x18;
    logs.push({
      lsn: formatLsnHex(lsn),
      prevLsn,
      phase,
      redo,
      undo,
      status,
    });
  };

  let next: NtfsDemoState = {
    ...prev,
    si: { ...prev.si },
    fn: { ...prev.fn },
    changed: {},
    crashInfo: null,
    logs,
    actionTick: prev.actionTick + 1,
  };

  if (action === 'toggleReg') {
    next.disableLastAccess = !prev.disableLastAccess;
    next.lastAction = next.disableLastAccess
      ? '已将注册表 NtfsDisableLastAccessUpdate 切换为 0x80000001（禁用 A 时间更新），后续只读访问不再修改 10H Atime。'
      : '已将注册表 NtfsDisableLastAccessUpdate 切换为 0x80000000（启用 A 时间更新），后续访问将同步刷新 10H Atime。';
  } else if (action === 'modify') {
    next.clockMs += 15 * 60 * 1000;
    const ts = formatDemoTs(next.clockMs);
    next.si.m = ts;
    next.si.e = ts;
    next.changed.si_m = true;
    next.changed.si_e = true;
    if (!next.disableLastAccess) {
      next.si.a = ts;
      next.changed.si_a = true;
    }
    pushLog('阶段 1 · 文件事务', 'UpdateNonresidentValue', 'RestorePreviousClusterData');
    pushLog('阶段 2 · $MFT 事务', 'UpdateResidentValue (10H M/E)', 'RestoreStandardInfo');
    next.lastAction =
      '编辑并保存文件内容：仅更新 10H 的 M 与 E（开启开关时含 A），10H 创建时间 C 及内核维护的 30H 全部保持不变。';
  } else if (action === 'access') {
    next.clockMs += 10 * 60 * 1000;
    const ts = formatDemoTs(next.clockMs);
    if (!next.disableLastAccess) {
      next.si.a = ts;
      next.changed.si_a = true;
      pushLog('阶段 2 · $MFT 事务', 'UpdateStandardInfo (Atime)', 'RestoreStandardInfo');
      next.lastAction = '只读打开文件：因注册表启用了访问时间记录（0x80000000），仅 10H 的 A 时间更新。';
    } else {
      next.lastAction =
        '只读打开文件：因注册表 NtfsDisableLastAccessUpdate = 0x80000001（Win7+ 默认行为），10H 与 30H 所有时间戳均未发生变化！';
    }
  } else if (action === 'moveSame') {
    next.clockMs += 30 * 60 * 1000;
    const ts = formatDemoTs(next.clockMs);
    next.volume = prev.volume === 'C:\\归档区\\' ? 'C:\\机械厂研发部\\' : 'C:\\归档区\\';
    next.si.e = ts;
    next.changed.si_e = true;
    next.fn = { c: ts, m: ts, e: ts, a: ts };
    next.changed.fn_c = true;
    next.changed.fn_m = true;
    next.changed.fn_e = true;
    next.changed.fn_a = true;
    pushLog('阶段 1 · 目录索引', 'DeleteIndexEntry + AddIndexEntry', 'RestoreOldIndexEntry');
    pushLog('阶段 2 · $MFT 事务', 'UpdateFileNameAttr (30H)', 'RestoreParentRef');
    next.lastAction = `同卷移动至 ${next.volume}：MFT 记录号保持 #${next.mftNum} 不变，10H 的 C/M/A 不变仅 E 更新；目录项重建使 30H 全部更新。`;
  } else if (action === 'copyUsb') {
    next.clockMs += 2 * 60 * 60 * 1000;
    const ts = formatDemoTs(next.clockMs);
    next.volume = 'F:\\U盘\\';
    next.mftNum = 108;
    // 关键取证规律：10H 的 M 继承源文件旧修改时间，而 C/E/A 变为当前复制时刻
    next.si.c = ts;
    next.si.e = ts;
    next.si.a = ts;
    next.changed.si_c = true;
    next.changed.si_e = true;
    next.changed.si_a = true;
    next.fn = { c: ts, m: ts, e: ts, a: ts };
    next.changed.fn_c = true;
    next.changed.fn_m = true;
    next.changed.fn_e = true;
    next.changed.fn_a = true;
    pushLog('阶段 1 · 分配簇', 'SetBitsInNonresidentBitMap', 'ClearBitsInNonresidentBitMap');
    pushLog('阶段 2 · 新建 MFT', 'InitializeFileRecordSegment (#108)', 'DeallocateFileRecordSegment');
    next.lastAction =
      '跨卷复制到 U 盘（F:\\U盘\\）：目标卷分配全新 MFT #108，10H 的 M 继承源文件旧修改时间，而 C/E/A 变为当前复制时刻 → 形成典型的「M 早于 C」复制证据链！';
  } else if (action === 'rename') {
    next.clockMs += 5 * 60 * 1000;
    const ts = formatDemoTs(next.clockMs);
    next.fileName = prev.fileName === '机密图纸.dwg' ? '普通资料.dwg' : '机密图纸.dwg';
    next.si.e = ts;
    next.changed.si_e = true;
    next.fn = { c: ts, m: ts, e: ts, a: ts };
    next.changed.fn_c = true;
    next.changed.fn_m = true;
    next.changed.fn_e = true;
    next.changed.fn_a = true;
    pushLog('阶段 1 · $I30 索引', 'DeleteIndexEntryAllocation', 'AddIndexEntryAllocation');
    pushLog('阶段 2 · $MFT 事务', 'UpdateResidentValue (30H Name)', 'RestoreFileNameAttr');
    next.lastAction = `文件重命名为 ${next.fileName}：10H 仅 E 更新（C/M/A 不变），30H 及父目录 $I30 索引节点同步更新。`;
  } else if (action === 'timestomp') {
    const fakeTs = '2025-01-01 08:00:00';
    next.si = { c: fakeTs, m: fakeTs, e: fakeTs, a: fakeTs };
    next.changed.si_c = true;
    next.changed.si_m = true;
    next.changed.si_e = true;
    next.changed.si_a = true;
    pushLog('阶段 2 · $MFT 事务', 'SetBasicInformation (API 篡改 10H)', 'RestoreStandardInfo');
    next.lastAction =
      '执行 Timestomp 反取证工具：攻击者通过 Windows API 将 10H (SI) 的四个时间全部倒回至 2025-01-01，但无法修改内核维护的 30H (FN) → 立刻暴露 SI 早于 FN 矛盾！';
  } else if (action === 'crash') {
    pushLog(
      '阶段 1 · 突发断电',
      'SetBitsInNonresidentBitMap (未提交)',
      'ClearBitsInNonresidentBitMap',
      'ROLLED_BACK',
    );
    next.checkpointLsn = lsn - 0x18;
    next.crashInfo = `重启挂载卷时，NTFS 读取 $LogFile 重启动区 RSTR（检查点 ${formatLsnHex(next.checkpointLsn)}），扫描后续 RCRD 缓冲记录：对已提交事务重放 Redo，对断电中断的未提交事务 ${formatLsnHex(lsn)} 执行 Undo（ClearBitsInNonresidentBitMap）回滚，避免位图与 MFT 孤立损坏。`;
    next.lastAction =
      '模拟写入中途系统崩溃并重启：演示 $LogFile 通过 RSTR + RCRD 执行 Redo/Undo 两阶段自动恢复。';
  }

  next.lsn = lsn;
  return next;
}

const ACTION_BUTTONS: { action: NtfsAction; label: string; style: string }[] = [
  {
    action: 'modify',
    label: '1. 编辑保存内容 (+15分)',
    style:
      'border-[var(--subject-accent)]/40 bg-[var(--subject-accent-soft)] text-[var(--subject-accent)] hover:border-[var(--subject-accent)]',
  },
  {
    action: 'access',
    label: '2. 只读打开访问 (+10分)',
    style: 'border-strong bg-card text-ink hover:border-[var(--subject-accent)]',
  },
  {
    action: 'moveSame',
    label: '3. 同卷移动目录 (+30分)',
    style: 'border-strong bg-card text-ink hover:border-[var(--subject-accent)]',
  },
  {
    action: 'copyUsb',
    label: '4. 跨卷复制到 U 盘 (+2小时)',
    style: 'border-[var(--status-amber)]/45 bg-amber-soft text-amber hover:border-[var(--status-amber)]',
  },
  {
    action: 'rename',
    label: '5. 重命名文件 (+5分)',
    style: 'border-strong bg-card text-ink hover:border-[var(--subject-accent)]',
  },
  {
    action: 'timestomp',
    label: '6. Timestomp 伪造 10H 时间',
    style: 'border-[var(--status-warn)]/45 bg-warn-soft text-warn hover:border-[var(--status-warn)]',
  },
  {
    action: 'crash',
    label: '7. 模拟崩溃 & $LogFile 恢复',
    style: 'border-[var(--status-ok)]/45 bg-ok-soft text-ok hover:border-[var(--status-ok)]',
  },
];

const TS_ROWS: { code: 'C' | 'M' | 'E' | 'A'; name: string; field: keyof MacbTimes }[] = [
  { code: 'C', name: '创建时间', field: 'c' },
  { code: 'M', name: '内容修改', field: 'm' },
  { code: 'E', name: 'MFT 更新', field: 'e' },
  { code: 'A', name: '最后访问', field: 'a' },
];

/**
 * kp19 内嵌交互沙盒：NTFS 10H (SI) vs 30H (FN) MACB 时间戳与 $LogFile 取证模拟器
 */
export function KpNtfsForensicsDemo() {
  const reducedMotion = useReducedMotion();
  const [demo, setDemo] = useState<NtfsDemoState>(() => createInitialNtfsDemo());

  const alerts = useMemo(() => evaluateNtfsForensics(demo), [demo]);
  const recentLogs = useMemo(() => demo.logs.slice(-4).reverse(), [demo.logs]);

  const dispatchAction = (action: NtfsAction) => {
    setDemo((prev) => reduceNtfsAction(prev, action));
  };

  const alertTone = (level: ForensicAlert['level']) => {
    if (level === 'danger') return 'warn' as const;
    if (level === 'warn') return 'amber' as const;
    if (level === 'info') return 'info' as const;
    return 'ok' as const;
  };

  return (
    <div className={`${labCardClass} space-y-4`}>
      {/* 标题与重置按钮 */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <FlaskConical
              className="h-4 w-4 shrink-0 text-[var(--subject-accent)]"
              aria-hidden="true"
            />
            <span>交互式演示：NTFS 文件操作、$LogFile 事务日志与 10H / 30H 时间戳联动沙盒</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            点击下方文件操作按钮，实时观察 10H（SI）与 30H（FN）时间戳变化、$LogFile 两阶段
            Redo/Undo 日志及取证引擎诊断结论。
          </p>
        </div>
        <button
          type="button"
          onClick={() => dispatchAction('reset')}
          className="min-h-[34px] cursor-pointer rounded-[var(--p-radius-sm)] border border-strong bg-subtle px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors duration-150 hover:border-[var(--subject-accent)] hover:text-ink active:scale-[0.98]"
        >
          重置初始文件
        </button>
      </div>

      {/* 实时元数据与注册表开关 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--p-radius-md)] border border-hairline bg-subtle px-3.5 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span>
            <strong className="text-ink">路径：</strong>
            <code className="mono font-semibold text-[var(--subject-accent)]">
              {demo.volume + demo.fileName}
            </code>
          </span>
          <span>
            <strong className="text-ink">MFT 记录号：</strong>
            <code className="mono font-semibold text-[var(--subject-accent)] tabular-nums">
              #{demo.mftNum}
            </code>
          </span>
          <span>
            <strong className="text-ink">MFT 头 LSN：</strong>
            <code className="mono font-semibold text-warn tabular-nums">
              {formatLsnHex(demo.lsn)}
            </code>
          </span>
          <span>
            <strong className="text-ink">模拟时钟：</strong>
            <code className="mono font-semibold text-ink tabular-nums">
              {formatDemoTs(demo.clockMs)}
            </code>
          </span>
        </div>
        <button
          type="button"
          onClick={() => dispatchAction('toggleReg')}
          title="切换 HKLM\...\NtfsDisableLastAccessUpdate 注册表开关"
          className={`min-h-[32px] cursor-pointer rounded-[var(--p-radius-sm)] border px-2.5 py-1 text-[11.5px] font-semibold transition-colors duration-150 active:scale-[0.98] ${
            demo.disableLastAccess
              ? 'border-[var(--status-amber)]/50 bg-amber-soft text-amber'
              : 'border-[var(--subject-accent)]/40 bg-card text-[var(--subject-accent)]'
          }`}
        >
          访问时间开关：
          {demo.disableLastAccess ? '0x80000001 (禁用 A 更新)' : '0x80000000 (记录 A 更新)'}
        </button>
      </div>

      {/* 操作按钮组 */}
      <div className="flex flex-wrap gap-2">
        {ACTION_BUTTONS.map((btn) => (
          <button
            key={btn.action}
            type="button"
            onClick={() => dispatchAction(btn.action)}
            className={`min-h-[36px] cursor-pointer rounded-[var(--p-radius-sm)] border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 active:scale-[0.98] ${btn.style}`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* 当前动作解析 */}
      <div className="rounded-r-[var(--p-radius-sm)] border-l-2 border-[var(--subject-accent)] bg-subtle px-3 py-2 text-xs leading-relaxed text-ink-secondary">
        <strong className="text-ink">当前动作解析：</strong>
        {demo.lastAction}
      </div>

      {/* 双栏状态区：10H/30H 时间戳对比表 + $LogFile 事务流 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 左栏：MACB 实时对比表 */}
        <div className="overflow-hidden rounded-[var(--p-radius-md)] border border-hairline bg-card lg:col-span-7">
          <div className="flex items-center justify-between border-b border-hairline bg-subtle px-3.5 py-2 text-xs font-bold text-ink">
            <span>10H ($STANDARD_INFORMATION) vs 30H ($FILE_NAME)</span>
            <span className="text-[11px] font-normal text-ink-muted">MACE 实时联动对比</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-hairline bg-subtle/60 text-ink-secondary">
                  <th className="px-3 py-2 font-semibold">时间戳</th>
                  <th className="px-3 py-2 font-semibold">10H 属性（SI · 易被工具改）</th>
                  <th className="px-3 py-2 font-semibold">30H 属性（FN · 内核维护）</th>
                </tr>
              </thead>
              <tbody>
                {TS_ROWS.map((row) => {
                  const siKey = `si_${row.field}` as const;
                  const fnKey = `fn_${row.field}` as const;
                  const siChanged = Boolean(demo.changed[siKey]);
                  const fnChanged = Boolean(demo.changed[fnKey]);
                  const siMismatch = row.code === 'C' && demo.si.c < demo.fn.c;
                  const mcAnomaly = row.code === 'M' && demo.si.m < demo.si.c;
                  const hasAnomaly = siMismatch || mcAnomaly;

                  return (
                    <tr
                      key={row.code}
                      className="border-b border-hairline last:border-b-0"
                    >
                      <td className="whitespace-nowrap px-3 py-2 font-semibold text-ink">
                        <span className="mono mr-1.5 inline-block w-5 rounded-[var(--p-radius-sm)] bg-[var(--subject-accent-soft)] text-center font-bold text-[var(--subject-accent)]">
                          {row.code}
                        </span>
                        {row.name}
                      </td>
                      <td
                        className={`mono relative overflow-hidden px-3 py-2 text-xs tabular-nums ${
                          siChanged ? 'ts-cell-changed bg-amber-soft' : ''
                        } ${
                          hasAnomaly
                            ? 'font-bold text-warn'
                            : siChanged
                              ? 'font-bold text-amber'
                              : 'text-ink'
                        }`}
                      >
                        {siChanged && !reducedMotion && (
                          <motion.span
                            key={`flash-${siKey}-${demo.actionTick}`}
                            initial={{ opacity: 0.45 }}
                            animate={{ opacity: 0 }}
                            transition={{ duration: 0.55, ease: EASE_ENTER }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[var(--status-amber)]"
                          />
                        )}
                        <motion.div
                          key={siChanged ? `si-${row.field}-${demo.actionTick}` : `si-${row.field}`}
                          initial={
                            siChanged && !reducedMotion ? { scale: 1.02 } : false
                          }
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.45, ease: EASE_ENTER }}
                          className="relative z-10 flex items-center justify-between gap-2"
                        >
                          <span>{demo.si[row.field]}</span>
                          {siChanged ? (
                            <span className="rounded-[var(--p-radius-sm)] border border-[var(--status-amber)]/40 bg-card px-1.5 py-0.5 font-sans text-[10px] font-semibold text-amber">
                              已更新
                            </span>
                          ) : (
                            <span className="font-sans text-[10px] text-ink-muted">未变</span>
                          )}
                        </motion.div>
                      </td>
                      <td
                        className={`mono relative overflow-hidden px-3 py-2 text-xs tabular-nums ${
                          fnChanged
                            ? 'ts-cell-changed bg-ok-soft font-bold text-ok'
                            : 'text-ink-secondary'
                        }`}
                      >
                        {fnChanged && !reducedMotion && (
                          <motion.span
                            key={`flash-${fnKey}-${demo.actionTick}`}
                            initial={{ opacity: 0.42 }}
                            animate={{ opacity: 0 }}
                            transition={{ duration: 0.55, ease: EASE_ENTER }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[var(--status-ok)]"
                          />
                        )}
                        <motion.div
                          key={fnChanged ? `fn-${row.field}-${demo.actionTick}` : `fn-${row.field}`}
                          initial={
                            fnChanged && !reducedMotion ? { scale: 1.02 } : false
                          }
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.45, ease: EASE_ENTER }}
                          className="relative z-10 flex items-center justify-between gap-2"
                        >
                          <span>{demo.fn[row.field]}</span>
                          {fnChanged ? (
                            <span className="rounded-[var(--p-radius-sm)] border border-[var(--status-ok)]/40 bg-card px-1.5 py-0.5 font-sans text-[10px] font-semibold text-ok">
                              已更新
                            </span>
                          ) : (
                            <span className="font-sans text-[10px] text-ink-muted">未变</span>
                          )}
                        </motion.div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 右栏：$LogFile 两阶段事务流 */}
        <div
          className="flex flex-col justify-between space-y-2.5 rounded-[var(--p-radius-md)] border p-3.5 lg:col-span-5"
          style={terminalBoxStyle}
        >
          <div
            className="flex items-center justify-between border-b pb-2 text-xs"
            style={{ borderColor: 'var(--p-slate-700)' }}
          >
            <span className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--p-slate-0)' }}>
              <span
                className="mono rounded-[var(--p-radius-sm)] px-1.5 py-0.5 text-[10px]"
                style={{
                  backgroundColor: 'var(--p-navy-700)',
                  color: 'var(--p-slate-0)',
                }}
              >
                RSTR
              </span>
              <span>$LogFile (MFT #2) 事务流</span>
            </span>
            <span className="mono text-[11px] tabular-nums" style={{ color: 'var(--p-slate-400)' }}>
              ChkPt: {formatLsnHex(demo.checkpointLsn)}
            </span>
          </div>

          <div className="mono max-h-[210px] space-y-1.5 overflow-y-auto pr-1 text-[11px] tabular-nums">
            {recentLogs.map((log) => {
              const rolledBack = log.status === 'ROLLED_BACK';
              return (
                <div
                  key={`${log.lsn}-${log.status}`}
                  className="rounded-[var(--p-radius-sm)] border px-2.5 py-1.5"
                  style={
                    rolledBack
                      ? {
                          backgroundColor: 'var(--p-coral-950)',
                          borderColor: 'var(--p-coral-600)',
                          color: 'var(--p-slate-200)',
                        }
                      : {
                          backgroundColor: 'var(--p-slate-800)',
                          borderColor: 'var(--p-slate-700)',
                          color: 'var(--p-slate-300)',
                        }
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-bold"
                      style={{
                        color: rolledBack ? 'var(--p-coral-400)' : 'var(--p-blue-400)',
                      }}
                    >
                      RCRD {log.lsn}
                    </span>
                    <span
                      className="rounded-[var(--p-radius-sm)] px-1.5 py-0.5 font-sans text-[10px] font-semibold"
                      style={{
                        backgroundColor: rolledBack
                          ? 'var(--p-coral-600)'
                          : 'var(--p-emerald-700)',
                        color: 'var(--p-slate-0)',
                      }}
                    >
                      {rolledBack ? '未提交 → 已 UNDO 回滚' : log.phase}
                    </span>
                  </div>
                  <div className="mt-1 text-[10.5px]" style={{ color: 'var(--p-slate-400)' }}>
                    Redo:{' '}
                    <span style={{ color: 'var(--p-emerald-400)' }}>{log.redo}</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--p-slate-400)' }}>
                    Undo:{' '}
                    <span style={{ color: 'var(--p-amber-400)' }}>{log.undo}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 实时取证引擎诊断结论 */}
      <div className="space-y-2">
        {alerts.map((alert) => (
          <StatusBanner key={alert.title} tone={alertTone(alert.level)}>
            <div className="font-bold">{alert.title}</div>
            <div className="mt-0.5 font-normal opacity-95">{alert.desc}</div>
          </StatusBanner>
        ))}
      </div>
    </div>
  );
}

export default KpNtfsForensicsDemo;
