import { NavLink } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import clsx from 'clsx'

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/app/avis', label: 'Avis', icon: '⭐' },
  { to: '/app/marketing', label: 'Marketing', icon: '📣' },
  { to: '/app/analytics', label: 'Analytics', icon: '📊' },
  { to: '/app/qr', label: 'QR & NFC', icon: '📱' },
  { to: '/app/settings', label: 'Paramètres', icon: '⚙️' },
  { to: '/app/help', label: 'Aide', icon: '❓' },
  { to: '/app/onboarding', label: 'Onboarding', icon: '🚀' },
]

interface SidebarProps {
  isOpen: boolean
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const { restaurants, selectedRestaurantId, selectRestaurant } = useAuth()

  return (
    <aside
      className={clsx(
        'relative z-30 hidden w-72 flex-shrink-0 flex-col gap-6 border-r border-white/5 bg-dark-200 p-6 transition-all lg:flex',
        {
          'w-20': !isOpen,
        },
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-500 to-rose-500 text-2xl font-bold">
            C
          </div>
          {isOpen && (
            <div>
              <h1 className="text-lg font-semibold text-white">Cartelia</h1>
              <p className="text-xs text-white/60">Copilot IA pour Restaurateurs</p>
            </div>
          )}
        </div>
      </div>

      <div>
        {restaurants.length > 0 ? (
          <select
            value={selectedRestaurantId ?? ''}
            onChange={(event) => selectRestaurant(event.target.value)}
            className={clsx(
              'w-full rounded-xl border border-white/10 bg-dark-300/80 p-3 text-sm text-white shadow-md focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20',
              {
                'opacity-0': !isOpen,
              },
            )}
          >
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.id} className="bg-dark-300 text-white">
                {restaurant.name}
              </option>
            ))}
          </select>
        ) : (
          isOpen && <p className="text-sm text-white/50">Aucun restaurant associé</p>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all',
                isActive
                  ? 'bg-violet-500/20 text-white shadow-inner shadow-violet-500/30'
                  : 'text-white/60 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <span className="text-lg">{item.icon}</span>
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={clsx('rounded-2xl bg-gradient-to-br from-violet-500/40 via-rose-500/30 to-coral-500/30 p-4', {
        hidden: !isOpen,
      })}>
        <h3 className="text-sm font-semibold text-white">Besoin d'aide rapide ?</h3>
        <p className="mt-1 text-xs text-white/70">Ouvrez le Copilot pour générer des réponses et des campagnes en un clic.</p>
      </div>
    </aside>
  )
}
