import { IconAlertOctagon, IconAlertTriangle, IconBulb, IconInfoCircle } from '@tabler/icons-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type CalloutType = 'note' | 'tip' | 'warning' | 'danger'

type CalloutProps = {
  type?: CalloutType
  title?: string
  children: ReactNode
}

const VARIANTS = {
  note: {
    label: 'Note',
    Icon: IconInfoCircle,
    container: 'border-border bg-muted/50',
    icon: 'text-muted-foreground',
  },
  tip: {
    label: 'Tip',
    Icon: IconBulb,
    container: 'border-callout-tip/30 bg-callout-tip/10',
    icon: 'text-callout-tip',
  },
  warning: {
    label: 'Warning',
    Icon: IconAlertTriangle,
    container: 'border-callout-warning/30 bg-callout-warning/10',
    icon: 'text-callout-warning',
  },
  danger: {
    label: 'Danger',
    Icon: IconAlertOctagon,
    container: 'border-destructive/30 bg-destructive/10',
    icon: 'text-destructive',
  },
} as const

export function Callout({ type = 'note', title, children }: CalloutProps) {
  const { label, Icon, container, icon } = VARIANTS[type]
  const heading = title ?? label

  return (
    <div
      role="note"
      aria-label={heading}
      className={cn('not-prose my-5 flex gap-3 rounded-lg border p-4', container)}
    >
      <Icon className={cn('mt-0.5 size-5 shrink-0', icon)} aria-hidden="true" />
      <div className="min-w-0 space-y-1.5">
        <p className="text-sm font-semibold text-foreground">{heading}</p>
        <div
          className={cn(
            'text-sm leading-relaxed text-foreground',
            '[&_p]:m-0 [&_p+p]:mt-2',
            '[&_a]:underline [&_a]:underline-offset-4',
            '[&_code]:rounded-md [&_code]:bg-background/60 [&_code]:px-1',
            '[&_code]:font-mono [&_code]:text-[0.85em]'
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
