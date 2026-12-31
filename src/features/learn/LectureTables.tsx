import { Table2 } from 'lucide-react';
import type { LectureTable } from '@/types/subject';
import { RichText } from './RichText';

interface LectureTablesProps {
  tables: LectureTable[];
}

/**
 * 响应式 Swiss Grid 结构对照表
 * 全部引用语义 Token，保证横向可滚动与暗色模式下高对比可读性。
 */
export function LectureTables({ tables }: LectureTablesProps) {
  if (!tables || tables.length === 0) return null;

  return (
    <div className="space-y-4">
      {tables.map((tbl, tIdx) => (
        <div
          key={`${tbl.title}-${tIdx}`}
          className="overflow-hidden rounded-lg border border-hairline bg-card shadow-[var(--shadow-xs)]"
        >
          <div className="flex items-center gap-2 border-b border-hairline bg-subtle px-4 py-3 sm:px-5">
            <Table2
              className="h-4 w-4 shrink-0 text-subject"
              aria-hidden="true"
            />
            <h5 className="text-xs font-bold text-ink sm:text-sm">
              <RichText content={tbl.title} mode="inline" />
            </h5>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-[13.5px]">
              <thead>
                <tr className="border-b border-strong bg-subtle/60 text-ink">
                  {tbl.headers.map((header, hIdx) => (
                    <th
                      key={`${header}-${hIdx}`}
                      scope="col"
                      className="whitespace-nowrap px-3.5 py-2.5 font-bold sm:px-4"
                    >
                      <RichText content={header} mode="inline" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-ink-secondary">
                {tbl.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      rIdx % 2 === 1
                        ? 'bg-subtle/35 transition-colors hover:bg-subject-soft/45'
                        : 'bg-card transition-colors hover:bg-subject-soft/45'
                    }
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={
                          cIdx === 0
                            ? 'whitespace-nowrap px-3.5 py-2.5 align-top font-semibold leading-[1.7] text-ink sm:px-4'
                            : 'px-3.5 py-2.5 align-top leading-[1.7] sm:px-4'
                        }
                      >
                        <RichText content={cell} mode="inline" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
