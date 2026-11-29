import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/cn'

export type ButtonVariant = 'accent' | 'dark' | 'light' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

type BaseProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Adds a circular arrow badge with a hover fly-through animation. */
  withArrow?: boolean
  className?: string
  children: ReactNode
}

type ButtonElementProps = BaseProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof BaseProps> & {
    as?: 'button'
    to?: never
  }

type LinkElementProps = BaseProps &
  Omit<LinkProps, keyof BaseProps | 'to'> & {
    as: 'link'
    to: string
  }

export type ButtonProps = ButtonElementProps | LinkElementProps

const baseClasses =
  'group group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-pill font-sans font-medium transition-all duration-300 hover:brightness-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-page active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50'

const variantClasses: Record<ButtonVariant, string> = {
  accent:
    'bg-accent text-accent-ink shadow-[0_12px_32px_-16px_rgba(201,242,61,0.7)] hover:bg-accent-hover',
  dark: 'bg-bg-dark text-text-inverse hover:bg-bg-dark-elevated',
  light:
    'border border-border-subtle bg-bg-surface text-text-primary hover:bg-bg-subtle',
  ghost: 'bg-transparent text-text-primary hover:bg-bg-subtle',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

const arrowBadgeClasses: Record<ButtonVariant, string> = {
  accent: 'bg-accent-ink/10',
  dark: 'bg-white/12',
  light: 'bg-black/5',
  ghost: 'bg-black/5',
}

const arrowBadgeSizeClasses: Record<ButtonSize, string> = {
  sm: 'size-5',
  md: 'size-6',
  lg: 'size-6',
}

const arrowMotionClasses =
  'transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]'

/**
 * Universal Solene action. Renders a `<button>` by default, or a router
 * `<Link>` when `as="link"` and `to` are provided.
 */
export function Button(props: ButtonProps) {
  const classes = cn(
    baseClasses,
    variantClasses[props.variant ?? 'accent'],
    sizeClasses[props.size ?? 'md'],
    props.className,
  )

  const content = (
    <>
      <span>{props.children}</span>
      {props.withArrow ? (
        <span
          aria-hidden="true"
          className={cn(
            'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
            arrowBadgeSizeClasses[props.size ?? 'md'],
            arrowBadgeClasses[props.variant ?? 'accent'],
          )}
        >
          <ArrowUpRight
            strokeWidth={1.75}
            className={cn(
              'absolute inset-0 m-auto h-3.5 w-3.5 sm:h-4 sm:w-4',
              arrowMotionClasses,
              'translate-x-0 translate-y-0 opacity-100 group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%] group-hover/btn:opacity-0',
            )}
          />
          <ArrowUpRight
            strokeWidth={1.75}
            className={cn(
              'absolute inset-0 m-auto h-3.5 w-3.5 -translate-x-[150%] translate-y-[150%] opacity-0 sm:h-4 sm:w-4',
              arrowMotionClasses,
              'group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 group-hover/btn:opacity-100',
            )}
          />
        </span>
      ) : null}
    </>
  )

  if (props.as === 'link') {
    const {
      as: _as,
      variant: _variant,
      size: _size,
      withArrow: _withArrow,
      className: _className,
      children: _children,
      ...linkProps
    } = props

    return (
      <Link className={classes} {...linkProps}>
        {content}
      </Link>
    )
  }

  const {
    as: _as,
    variant: _variant,
    size: _size,
    withArrow: _withArrow,
    className: _className,
    children: _children,
    ...buttonProps
  } = props

  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
