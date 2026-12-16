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
        'inline-flex h-8 items-center gap-2 rounded-full cursor-pointer',
        'border border-border/50 bg-muted/50 px-3',
        'text-sm text-foreground/90'
      )}
    >
      <span aria-hidden="true" className="relative flex size-2 shrink-0">
        <span
          className={cn(
            'absolute inline-flex size-full rounded-full',
            'bg-contrib opacity-75 motion-safe:animate-ping'
          )}
        />
        <span className="relative inline-flex size-2 rounded-full bg-contrib" />
      </span>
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
