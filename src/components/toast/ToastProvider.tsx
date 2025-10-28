import React, { createContext, useContext, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export type ToastOptions = {
  id?: string
  title: string
  description?: string
  type?: ToastType
  duration?: number
}

type ToastContextValue = {
  showToast: (toast: ToastOptions) => void
  dismissToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

const DEFAULT_DURATION = 5000

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Required<ToastOptions>[]>([])

  const showToast = (toast: ToastOptions) => {
    const id = toast.id ?? crypto.randomUUID()
    const toastWithDefaults: Required<ToastOptions> = {
      id,
      title: toast.title,
      description: toast.description ?? '',
      type: toast.type ?? 'info',
      duration: toast.duration ?? DEFAULT_DURATION,
    }

    setToasts((prev) => [...prev, toastWithDefaults])

    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, toastWithDefaults.duration)
  }

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const value = useMemo(() => ({ showToast, dismissToast }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="fixed right-4 top-4 z-[2000] flex w-full max-w-sm flex-col gap-3">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={clsx(
                'rounded-2xl p-4 shadow-lg backdrop-blur-md transition-all',
                {
                  'bg-emerald-500/10 text-emerald-200 border border-emerald-500/40': toast.type === 'success',
                  'bg-rose-500/10 text-rose-200 border border-rose-500/40': toast.type === 'error',
                  'bg-amber-500/10 text-amber-100 border border-amber-500/40': toast.type === 'warning',
                  'bg-violet-500/10 text-violet-100 border border-violet-500/40': toast.type === 'info',
                },
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-white/80">{toast.title}</p>
                  {toast.description && (
                    <p className="mt-1 text-sm text-white/70">{toast.description}</p>
                  )}
                </div>
                <button
                  onClick={() => dismissToast(toast.id)}
                  className="text-white/60 transition hover:text-white"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
