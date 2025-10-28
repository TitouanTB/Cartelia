import clsx from 'clsx'
import React from 'react'

export type Column<T> = {
  header: string
  accessor: keyof T | ((row: T) => React.ReactNode)
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: (row: T) => string
  emptyState?: React.ReactNode
  isLoading?: boolean
}

export function DataTable<T>({ columns, data, rowKey, emptyState, isLoading }: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-dark-200/60">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-dark-200/60">
        {emptyState ?? <p className="text-sm text-white/60">Aucune donnée disponible</p>}
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-dark-200/80 shadow-lg">
      <table className="min-w-full divide-y divide-white/5">
        <thead className="bg-white/5">
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                className={clsx('px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white/60', column.className)}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {data.map((row) => (
            <tr key={rowKey(row)} className="hover:bg-white/5">
              {columns.map((column) => (
                <td key={column.header} className={clsx('whitespace-nowrap px-6 py-4 text-sm text-white/80', column.className)}>
                  {typeof column.accessor === 'function' ? column.accessor(row) : String(row[column.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
