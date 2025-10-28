import { useAuth } from '@/context/AuthContext'
import { useState } from 'react'
import clsx from 'clsx'

interface HeaderProps {
  onMenuClick: () => void
  onChatClick: () => void
}

export default function Header({ onMenuClick, onChatClick }: HeaderProps) {
  const { user, logout } = useAuth()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/5 bg-dark-200/95 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="rounded-xl p-2 text-white/70 hover:bg-white/5 hover:text-white lg:hidden">
          ☰
        </button>
        <div className="relative">
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-64 rounded-xl border border-white/10 bg-dark-300/80 px-4 py-2 text-sm text-white placeholder-white/40 shadow-md focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          />
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
            🔍
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onChatClick}
          className="flex items-center gap-2 rounded-xl border border-violet-500/40 bg-gradient-to-r from-violet-500/20 to-rose-500/20 px-4 py-2 text-sm font-medium text-white transition-all hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/30"
        >
          <span className="text-base">💬</span>
          <span className="hidden sm:inline">Copilot</span>
        </button>

        <button className="relative rounded-xl p-2 text-white/70 hover:bg-white/5 hover:text-white">
          <span className="text-xl">🔔</span>
          <div className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-dark-200 bg-rose-500"></div>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-2 rounded-xl p-2 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-rose-500"></div>
            <span className="hidden font-medium text-white sm:inline">{user?.email?.split('@')[0] || 'User'}</span>
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-white/10 bg-dark-300 shadow-lg">
              <div className="p-3">
                <p className="text-sm font-medium text-white">{user?.email}</p>
                <p className="mt-1 text-xs text-white/50">Restaurant Manager</p>
              </div>
              <div className="border-t border-white/10">
                <button
                  onClick={handleLogout}
                  className="w-full p-3 text-left text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                >
                  Déconnexion
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
