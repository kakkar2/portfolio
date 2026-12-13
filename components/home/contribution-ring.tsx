import type { ReactNode } from 'react'

import type { ContributionDay } from '@/lib/github'

const SIZE = 136
const CENTER = SIZE / 2
const RADIUS = 64
const GAP_DEG = 4

const LEVELS = [
  'stroke-border',
  'stroke-primary/25',
  'stroke-primary/50',
  'stroke-primary/75',
  'stroke-primary',
] as const

function polar(angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180
  return [
    (CENTER + RADIUS * Math.cos(rad)).toFixed(2),
    (CENTER + RADIUS * Math.sin(rad)).toFixed(2),
  ] as const
}

function arc(index: number, total: number) {
  const step = 360 / total
  const [x1, y1] = polar(index * step + GAP_DEG / 2)
  const [x2, y2] = polar((index + 1) * step - GAP_DEG / 2)
  return `M${x1} ${y1}A${RADIUS} ${RADIUS} 0 0 1 ${x2} ${y2}`
}

export function ContributionRing({
  days,
  total,
  children,
}: {
  days: ContributionDay[]
  total: number
  children: ReactNode
}) {
  const max = Math.max(...days.map((day) => day.count), 1)

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative size-[136px]">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full"
          fill="none"
          strokeLinecap="round"
          strokeWidth={4}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
        >
          {days.map((day, index) => {
            const level = day.count === 0 ? 0 : Math.max(1, Math.ceil((day.count / max) * 4))
            return (
              <path className={LEVELS[level]} d={arc(index, days.length)} key={day.date}>
                <title>{`${day.date}: ${day.count} contributions`}</title>
              </path>
            )
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center">{children}</div>
      </div>
      <figcaption className="font-mono text-xs text-muted-foreground">
        last 30 days · {total.toLocaleString('en-US')} contributions
      </figcaption>
    </figure>
  )
}
