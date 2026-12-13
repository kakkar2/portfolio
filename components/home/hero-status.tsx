import { IconGitCommit } from '@tabler/icons-react'
import Link from 'next/link'

import type { GithubActivity } from '@/lib/github'
import { cn } from '@/lib/utils'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

export function HeroStatus({ lastPush }: { lastPush: NonNullable<GithubActivity['lastPush']> }) {
  return (
    <Link
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border',
        'bg-background/60 px-3 py-1 text-sm transition-colors',
        'hover:bg-accent'
      )}
      href={lastPush.url}
      rel="noopener noreferrer"
      target="_blank"
    >
      <IconGitCommit aria-hidden="true" className="size-4 text-primary" />
      <span className="text-muted-foreground">last push</span>
      <span className="font-medium text-foreground">{lastPush.name}</span>
      <span className="text-muted-foreground">
        · {dateFormat.format(new Date(lastPush.pushedAt))}
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </Link>
  )
}
