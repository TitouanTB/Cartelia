import clsx from 'clsx'
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react'

type BaseProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  className?: string
}

interface ButtonAsButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  as?: 'button'
}

interface ButtonAsLinkProps extends BaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> {
  as: 'a'
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  as = 'button',
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40',
    {
      'bg-gradient-to-r from-violet-500 to-rose-500 text-white shadow-lg shadow-violet-500/30 hover:scale-[1.01]': variant === 'primary',
      'border border-white/10 bg-white/5 text-white/80 hover:border-violet-500/40 hover:text-white': variant === 'secondary',
      'text-white/60 hover:bg-white/5 hover:text-white': variant === 'ghost',
      'bg-rose-500 text-white shadow-lg shadow-rose-500/30 hover:scale-[1.01]': variant === 'danger',
    },
    {
      'px-3 py-1.5 text-xs': size === 'sm',
      'px-4 py-2 text-sm': size === 'md',
      'px-6 py-3 text-base': size === 'lg',
    },
    className,
  )

  if (as === 'a') {
    const linkProps = props as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={classes} {...linkProps}>
        {icon && <span>{icon}</span>}
        {children}
      </a>
    )
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={classes} {...buttonProps}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  )
}
