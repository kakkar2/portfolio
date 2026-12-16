export type DayPhase = 'dawn' | 'day' | 'dusk' | 'night'

/** Map a 24-hour clock hour (0-23) to a day phase for the location chip icon. */
export function getDayPhase(hour: number): DayPhase {
  if (hour >= 5 && hour < 7) return 'dawn'
  if (hour >= 7 && hour < 17) return 'day'
  if (hour >= 17 && hour < 19) return 'dusk'
  return 'night'
}

/** Return the current epoch timestamp in ms for SSR initial clock rendering. */
export function getServerTimestamp(): number {
  return Date.now()
}
