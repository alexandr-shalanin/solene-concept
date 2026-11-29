import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/lib/cn'

export type ContainerProps = ComponentPropsWithoutRef<'div'>

/**
 * Centered page container with the shared Solene gutters.
 * Keep section widths consistent by always wrapping content in this.
 */
export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12', className)}
      {...props}
    />
  )
}
