import { IconBrandGithub } from '@tabler/icons-react'

import type { GithubActivity } from '@/lib/github'
import { cn } from '@/lib/utils'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

export function HeroStatus({ lastPush }: { lastPush: NonNullable<GithubActivity['lastPush']> }) {
  return (
    <div
      className={cn(
        'inline-flex h-8 items-center gap-2 rounded-full',
        'border border-border/60 bg-muted/40 px-3',
        'text-sm tabular-nums text-foreground/90'
      )}
    >
      <IconBrandGithub aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
      <span className="text-muted-foreground">last push</span>
      <span className="text-muted-foreground">
        · {dateFormat.format(new Date(lastPush.pushedAt))}
      </span>
    </div>
  )
}
