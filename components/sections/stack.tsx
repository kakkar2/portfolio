'use client'

import { Icon } from '@iconify/react'
import { IconArrowUpRight } from '@tabler/icons-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

import { type StackItem, stack } from '@/data/stack'
import { cn } from '@/lib/utils'

function StackTile({ item }: { item: StackItem }) {
  const tileClass = cn(
    'group/item inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5',
    'text-xs font-medium transition-all duration-200 ease-out',
    'motion-safe:hover:-translate-y-0.5',
    item.core
      ? 'border-primary/30 bg-primary/5 text-foreground hover:border-primary/50 hover:bg-primary/10'
      : 'border-border/70 bg-muted/40 text-foreground/85 hover:border-border hover:bg-muted/70 hover:text-foreground'
  )

  const content = (
    <>
      {item.icon ? (
        <span
          className={cn(
            'flex size-5 shrink-0 items-center justify-center',
            'opacity-85 grayscale transition-all duration-200',
            'group-hover/item:opacity-100 group-hover/item:grayscale-0'
          )}
        >
          <Icon aria-hidden="true" className="size-4" icon={item.icon} />
        </span>
      ) : null}
      <span className="truncate font-mono text-xs">{item.name}</span>
      {item.href ? (
        <IconArrowUpRight
          aria-hidden="true"
          className={cn(
            'ml-auto size-3.5 shrink-0 text-muted-foreground/70',
            'transition-transform duration-200 group-hover/item:text-foreground',
            'motion-safe:group-hover/item:translate-x-0.5',
            'motion-safe:group-hover/item:-translate-y-0.5'
          )}
        />
      ) : null}
    </>
  )

  if (item.href) {
    return (
      <a className={tileClass} href={item.href} rel="noopener noreferrer" target="_blank">
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }

  return <div className={tileClass}>{content}</div>
}

export function StackSection() {
  const [activeId, setActiveId] = useState<string>('all')
  const prefersReducedMotion = useReducedMotion()

  const visibleCategories = activeId === 'all' ? stack : stack.filter((c) => c.id === activeId)

  const tabs = [
    { id: 'all', label: 'All' },
    ...stack.map((c) => ({ id: c.id, label: c.shortLabel })),
  ]

  return (
    <section aria-labelledby="stack-heading" className="py-6" id="stack">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2
          className="frost-heading text-xl font-semibold tracking-tight sm:text-2xl"
          id="stack-heading"
        >
          Stack
        </h2>

        <div
          aria-label="Filter stack by category"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-border/60 bg-muted/40 p-1"
          role="tablist"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                aria-selected={isActive}
                className={cn(
                  'relative cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium',
                  'transition-colors outline-none',
                  'focus-visible:ring-2 focus-visible:ring-ring',
                  isActive ? 'text-foreground' : 'text-foreground/75 hover:text-foreground'
                )}
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                role="tab"
                type="button"
              >
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-background shadow-xs"
                    layoutId="stack-active-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="divide-y divide-border/60"
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            key={activeId}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
          >
            {visibleCategories.map((category) => {
              const categoryNumber = String(
                stack.findIndex((c) => c.id === category.id) + 1
              ).padStart(2, '0')
              return (
                <div className="p-4 sm:p-5" key={category.id}>
                  <div className="mb-3 flex items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-muted-foreground tabular-nums"
                      >
                        {categoryNumber}
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">{category.label}</h3>
                      <span className="text-xs text-foreground/75">{category.summary}</span>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {category.items.length}
                    </span>
                  </div>

                  <ul
                    aria-label={`${category.label} technologies`}
                    className="flex flex-wrap gap-2"
                    role="list"
                  >
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <StackTile item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
