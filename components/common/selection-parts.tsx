import { cn } from '@/lib/utils'

export const CORNERS = [
  '-top-1 -left-1',
  '-top-1 -right-1',
  '-right-1 -bottom-1',
  '-bottom-1 -left-1',
] as const

export const HANDLE = 'absolute size-2 border border-primary bg-background'

export const PILL = cn(
  'absolute rounded-sm bg-primary px-1.5 py-0.5 select-none',
  'font-mono text-[10px] leading-none text-primary-foreground tabular-nums'
)

export function SelectionHandles({ className }: { className?: string }) {
  return (
    <>
      {CORNERS.map((corner) => (
        <span
          aria-hidden="true"
          className={cn('absolute size-2 border border-primary bg-background', corner, className)}
          key={corner}
        />
      ))}
    </>
  )
}
