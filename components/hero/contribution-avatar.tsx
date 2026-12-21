import Image from 'next/image'

import { type ContributionDay, type Level, toLevel } from '@/lib/github/contributions'
import { resolveStaticImage } from '@/lib/preview-images'
import { cn } from '@/lib/utils'

const SIZE = 112
const STROKE = 2.5
const N = 30
const GAP = 5
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const SLOT = CIRCUMFERENCE / N
const DASH = SLOT - GAP

const LEVEL_STROKE: Record<Level, string> = {
  0: 'stroke-contrib/15',
  1: 'stroke-contrib/35',
  2: 'stroke-contrib/55',
  3: 'stroke-contrib/80',
  4: 'stroke-contrib',
}

type ContributionAvatarProps = {
  src: string
  alt: string
  objectPosition?: string
  days: ContributionDay[] | null
}

export function ContributionAvatar({
  src,
  alt,
  objectPosition = '50% 20%',
  days,
}: ContributionAvatarProps) {
  const counts = days ? days.slice(-N).map((day) => day.count) : Array.from({ length: N }, () => 0)
  const max = Math.max(...counts, 0)
  const resolvedSrc = resolveStaticImage(src)

  return (
    <div className="group relative size-28 shrink-0">
      <div className="absolute inset-[5px] overflow-hidden rounded-full bg-muted">
        <Image
          alt={alt}
          className={cn(
            'object-cover',
            'motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]',
            'motion-safe:group-hover:scale-[1.03]'
          )}
          fetchPriority="high"
          fill
          loading="eager"
          placeholder={typeof resolvedSrc === 'string' ? 'empty' : 'blur'}
          priority
          sizes="102px"
          src={resolvedSrc}
          style={{ objectPosition }}
        />
      </div>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -rotate-90"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
      >
        {counts.map((count, index) => {
          const level = toLevel(count, max)
          return (
            <circle
              className={LEVEL_STROKE[level]}
              cx={SIZE / 2}
              cy={SIZE / 2}
              fill="none"
              key={days?.[index]?.date ?? index}
              r={RADIUS}
              strokeDasharray={`${DASH} ${CIRCUMFERENCE - DASH}`}
              strokeDashoffset={-index * SLOT}
              strokeLinecap="round"
              strokeWidth={STROKE}
            />
          )
        })}
      </svg>
    </div>
  )
}
