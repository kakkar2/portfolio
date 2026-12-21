import { LocalTime } from '@/components/hero/local-time'
import { cn } from '@/lib/utils'

type LocationChipProps = {
  city: string
  country: string
  timeZone: string
  initialTimestamp?: number
}

export function LocationChip({ city, country, timeZone, initialTimestamp }: LocationChipProps) {
  return (
    <div
      className={cn(
        'inline-flex h-8 items-center gap-2 rounded-full',
        'border border-border/60 bg-muted/40 px-3',
        'text-sm tabular-nums text-foreground/90'
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-contrib ring-2 ring-contrib/20"
      />
      <span>
        {city}, {country}
      </span>
      <span aria-hidden="true" className="text-muted-foreground">
        ·
      </span>
      <LocalTime initialTimestamp={initialTimestamp} timeZone={timeZone} />
    </div>
  )
}
