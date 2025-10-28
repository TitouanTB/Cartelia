import { createPortal } from 'react-dom'
import clsx from 'clsx'

interface ModalProps {
  isOpen: boolean
  title: string
  description?: string
  onClose: () => void
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeMap = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-5xl',
}

export default function Modal({ isOpen, onClose, title, description, children, size = 'md' }: ModalProps) {
  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
      <div className={clsx('relative w-full rounded-3xl border border-white/10 bg-dark-200/95 p-8 shadow-2xl', sizeMap[size])}>
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-white/60 transition hover:bg-white/5 hover:text-white"
        >
          ✕
        </button>
        <div>
          <h2 className="text-2xl font-semibold text-white">{title}</h2>
          {description && <p className="mt-2 text-sm text-white/60">{description}</p>}
        </div>
        <div className="mt-6 max-h-[70vh] overflow-y-auto pr-2 text-white/80">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
