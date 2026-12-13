'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { PILL, SelectionHandles } from '@/components/common/selection-parts'
import { cn } from '@/lib/utils'

type SelectionContextValue = {
  layoutId: string
  activeId: string | null
  setActiveId: (id: string | null) => void
}

const SelectionContext = createContext<SelectionContextValue | null>(null)

function useSelection() {
  const context = useContext(SelectionContext)
  if (!context) {
    throw new Error('SelectionItem must be rendered inside SelectionGroup')
  }
  return context
}

export function SelectionGroup({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const layoutId = useId()
  const [activeId, setActiveId] = useState<string | null>(null)
  const value = useMemo(() => ({ layoutId, activeId, setActiveId }), [layoutId, activeId])

  return (
    <SelectionContext.Provider value={value}>
      <div
        className={className}
        onPointerLeave={() => setActiveId(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setActiveId(null)
          }
        }}
      >
        {children}
      </div>
    </SelectionContext.Provider>
  )
}

export function SelectionItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const { layoutId, activeId, setActiveId } = useSelection()
  const id = useId()
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const [size, setSize] = useState({ width: 0, height: 0 })
  const isActive = activeId === id

  const activate = () => {
    const el = ref.current
    if (!el) return
    setSize({ width: el.offsetWidth, height: el.offsetHeight })
    setActiveId(id)
  }

  return (
    <span
      ref={ref}
      className={cn('relative inline-flex', className)}
      onFocus={activate}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') activate()
      }}
    >
      {children}
      <AnimatePresence>
        {isActive && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: 1 }}
            className="pointer-events-none absolute inset-0 z-10 border border-primary"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            layoutId={layoutId}
            transition={
              reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 38 }
            }
          >
            <SelectionHandles />
            <span className={cn(PILL, 'top-full left-1/2 mt-2 -translate-x-1/2')}>
              {size.width} × {size.height}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}
