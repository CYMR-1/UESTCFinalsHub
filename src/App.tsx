import { Moon, Sun } from 'lucide-react';
import { SUBJECT_REGISTRY } from '@/subjects/registry';
import { useTheme } from '@/lib/theme';

/**
 * Wave 0 占位应用壳：用于验证主题切换、三层 Token、路由与多科目注册表连通性
 */
export function App() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <div
      className="min-h-screen px-6 py-10"
      style={{
        backgroundColor: 'var(--surface-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p
              className="mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--accent-primary)' }}
            >
              UESTCFinalsHub · Wave 0 Foundation
            </p>
            <h1 className="font-serif-title mt-1 text-3xl font-bold">
              电子科技大学期末复习工作台
            </h1>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="切换亮暗主题"
            className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{resolvedTheme === 'dark' ? '亮色模式' : '暗色模式'}</span>
          </button>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          {SUBJECT_REGISTRY.map((subject) => (
            <article
              key={subject.id}
              className="rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="mono text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {subject.code}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor:
                      subject.status === 'active'
                        ? 'var(--status-ok-soft)'
                        : 'var(--surface-subtle)',
                    color:
                      subject.status === 'active'
                        ? 'var(--status-ok)'
                        : 'var(--ink-muted)',
                  }}
                >
                  {subject.status === 'active' ? '已上线' : '筹备中'}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold">{subject.name}</h2>
              <p
                className="mt-1.5 text-sm leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {subject.description}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;
