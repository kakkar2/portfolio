'use client'

import { IconMoonStars, IconSun, IconSunrise, IconSunset2 } from '@tabler/icons-react'
import { useCallback, useSyncExternalStore } from 'react'

import { type DayPhase, getDayPhase } from '@/lib/day-phase'

function subscribe(cb: () => void) {
  let t: ReturnType<typeof setTimeout>
  const schedule = () => {
    t = setTimeout(
      () => {
        cb()
        schedule()
      },
      60_000 - (Date.now() % 60_000)
    )
  }
  schedule()
  return () => clearTimeout(t)
}

const getSnapshot = () => Math.floor(Date.now() / 60_000)

const timeFormatters = new Map<string, Intl.DateTimeFormat>()
const hourFormatters = new Map<string, Intl.DateTimeFormat>()

function getTimeFormatter(timeZone: string) {
  let formatter = timeFormatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    timeFormatters.set(timeZone, formatter)
  }
  return formatter
}

function getHourFormatter(timeZone: string) {
  let formatter = hourFormatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      hourCycle: 'h23',
    })
    hourFormatters.set(timeZone, formatter)
  }
  return formatter
}

const PHASE_ICON: Record<DayPhase, typeof IconSun> = {
  dawn: IconSunrise,
  day: IconSun,
  dusk: IconSunset2,
  night: IconMoonStars,
}

export function LocalTime({
  timeZone,
  initialTimestamp,
}: {
  timeZone: string
  initialTimestamp?: number
}) {
  const initialMinute =
    initialTimestamp !== undefined ? Math.floor(initialTimestamp / 60_000) : null
  const getServerSnapshot = useCallback(() => initialMinute, [initialMinute])
  const minuteTick = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (minuteTick === null) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="size-4 shrink-0" />
        <span aria-hidden="true" className="min-w-[6ch] tabular-nums" />
      </span>
    )
  }

  const now = new Date(minuteTick * 60_000)
  const formatted = getTimeFormatter(timeZone).format(now).replace(/\s+/g, ' ').trim().toLowerCase()
  const [hours, rest] = formatted.split(':')
  const hour = Number(getHourFormatter(timeZone).format(now))
  const phase = getDayPhase(Number.isNaN(hour) ? 12 : hour)
  const PhaseIcon = PHASE_ICON[phase]

  return (
    <span className="inline-flex items-center gap-1.5">
      <PhaseIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      <time className="tabular-nums" dateTime={now.toISOString()}>
        {rest !== undefined ? (
          <>
            {hours}
            <span className="motion-safe:animate-colon-blink">:</span>
            {rest}
          </>
        ) : (
          formatted
        )}
      </time>
    </span>
  )
}
