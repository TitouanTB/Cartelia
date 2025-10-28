import clsx from 'clsx'

export type KPICardProps = {
  label: string
  value: string | number
  change?: number
  trend?: 'up' | 'down' | 'stable'
  icon?: string
  gradient?: string
}

export default function KPICard({
  label,
  value,
  change,
  trend = 'stable',
  icon,
  gradient = 'from-violet-500 to-rose-500',
}: KPICardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-dark-200 to-dark-300 p-6 shadow-xl">
      {icon && (
        <div
          className={clsx(
            'absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-10',
            gradient,
          )}
        ></div>
      )}
      <div className="relative z-10">
        <p className="text-sm font-medium uppercase tracking-wider text-white/60">{label}</p>
        <div className="mt-3 flex items-baseline gap-3">
          <p className="text-4xl font-bold text-white">{value}</p>
          {change !== undefined && (
            <span
              className={clsx('text-sm font-semibold', {
                'text-emerald-400': trend === 'up',
                'text-rose-400': trend === 'down',
                'text-white/50': trend === 'stable',
              })}
            >
              {trend === 'up' ? '▲' : trend === 'down' ? '▼' : '—'} {Math.abs(change)}%
            </span>
          )}
        </div>
        {icon && <div className="mt-4 text-3xl opacity-30">{icon}</div>}
      </div>
    </div>
  )
}
