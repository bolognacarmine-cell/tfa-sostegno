import { cn } from '@/lib/utils'

export type TableColumn<T> = {
  key: keyof T
  label: string
  className?: string
}

export default function Table<T extends Record<string, unknown>>({
  columns,
  data,
  className,
}: {
  columns: TableColumn<T>[]
  data: T[]
  className?: string
}) {
  return (
    <div className={cn('w-full', className)}>
      <div className="grid gap-3 sm:hidden">
        {data.map((row, idx) => (
          <div key={idx} className="rounded-lg bg-white p-4 shadow-sm dark:bg-dark-card">
            <dl className="space-y-2">
              {columns.map((c) => (
                <div key={String(c.key)} className="grid grid-cols-3 gap-3">
                  <dt className="col-span-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-dark-muted">
                    {c.label}
                  </dt>
                  <dd className="col-span-2 text-sm text-apptext dark:text-dark-text">
                    {String(row[c.key] ?? '')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-dark-card sm:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr>
              {columns.map((c) => (
                <th key={String(c.key)} className={cn('px-4 py-3 font-semibold', c.className)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="border-t border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/40"
              >
                {columns.map((c) => (
                  <td key={String(c.key)} className={cn('px-4 py-3 align-top', c.className)}>
                    {String(row[c.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
