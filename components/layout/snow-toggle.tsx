'use client'

import { Snowflake } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { getSnowServerSnapshot, getSnowSnapshot, setSnowEnabled, subscribeSnow } from '@/lib/snow'
import { cn } from '@/lib/utils'

/**
 * Navbar toggle for the winter snow overlay.
 */
export function SnowToggle() {
  const enabled = useSyncExternalStore(subscribeSnow, getSnowSnapshot, getSnowServerSnapshot)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'h-10 w-10')}
        aria-hidden="true"
      />
    )
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => setSnowEnabled(!enabled)}
          aria-pressed={enabled}
          aria-label={enabled ? 'Disable snow effect' : 'Enable snow effect'}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon' }),
            'relative h-10 w-10 cursor-pointer transition-colors',
            enabled
              ? 'text-foreground hover:text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Snowflake
            className={cn(
              'size-4 transition-transform duration-300',
              enabled ? 'rotate-0 opacity-100' : '-rotate-45 opacity-60'
            )}
            aria-hidden="true"
          />
          {enabled && (
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 size-1 rounded-full bg-sky-400 dark:bg-sky-300"
            />
          )}
        </button>
      </TooltipTrigger>

      <TooltipContent side="bottom">
        <span>{enabled ? 'Turn snow off' : 'Turn snow on'}</span>
      </TooltipContent>
    </Tooltip>
  )
}
