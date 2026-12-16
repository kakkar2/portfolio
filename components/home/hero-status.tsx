import { IconBrandGithub } from '@tabler/icons-react'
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
        'group inline-flex h-8 items-center gap-2 rounded-full',
        'border border-border/50 bg-muted/50 px-3',
        'text-sm text-foreground/90 transition-colors',
        'hover:border-border hover:bg-muted/80'
      )}
      href={lastPush.url}
      rel="noopener noreferrer"
      target="_blank"
    >
      <IconBrandGithub
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
      />
      <span className="text-muted-foreground">last push</span>
      <span className="font-medium text-foreground">{lastPush.name}</span>
      <span className="text-muted-foreground">
        · {dateFormat.format(new Date(lastPush.pushedAt))}
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </Link>
  )
}
