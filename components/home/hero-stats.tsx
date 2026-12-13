import type { GithubActivity } from '@/lib/github'

const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export function HeroStats({ activity }: { activity: GithubActivity }) {
  const stats = [
    { label: 'contributions this year', value: activity.yearTotal },
    { label: 'merged pull requests', value: activity.mergedPulls },
    { label: 'stars earned', value: activity.stars },
    { label: 'public repositories', value: activity.publicRepos },
  ].filter((stat) => stat.value > 0)

  if (stats.length === 0) return null

  return (
    <dl className="grid grid-cols-2 gap-6 sm:flex sm:gap-0 sm:divide-x sm:divide-border">
      {stats.map((stat) => (
        <div className="flex flex-col-reverse items-center gap-1 sm:px-8" key={stat.label}>
          <dt className="text-xs text-muted-foreground">{stat.label}</dt>
          <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {compact.format(stat.value)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
