'use client'

import {
  type MotionValue,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { CORNERS, HANDLE, PILL } from '@/components/common/selection-parts'
import { cn } from '@/lib/utils'

const DRAW_DELAY = 0.35
const DRAW_DURATION = 1.2
const LINE = 'absolute bg-primary'

function Handle({
  at,
  className,
  progress,
}: {
  at: number
  className: string
  progress: MotionValue<number>
}) {
  const range = [at - 0.03, at]
  const opacity = useTransform(progress, range, [0, 1])
  const scale = useTransform(progress, range, [0.4, 1])

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        HANDLE,
        'transition-colors motion-reduce:transition-none',
        'group-hover/frame:bg-primary',
        className
      )}
      style={{ opacity, scale }}
    />
  )
}

export function HeroNameFrame({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const progress = useMotionValue(0)
  const width = useMotionValue(0)
  const height = useMotionValue(0)

  const top = useTransform(progress, [0, 0.25], [0, 1])
  const right = useTransform(progress, [0.25, 0.5], [0, 1])
  const bottom = useTransform(progress, [0.5, 0.75], [0, 1])
  const left = useTransform(progress, [0.75, 1], [0, 1])
  const pillOpacity = useTransform(progress, [0, 0.05], [0, 1])
  const tagOpacity = useTransform(progress, [0.9, 1], [0, 1])
  const dimensions = useTransform([top, right, width, height], (values: number[]) => {
    const [t = 0, r = 0, w = 0, h = 0] = values
    return `${Math.round(t * w)} × ${Math.round(r * h)}`
  })

  useEffect(() => {
    const el = frameRef.current
    if (!el) return

    const measure = () => {
      width.set(el.offsetWidth)
      height.set(el.offsetHeight)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width, height])

  useEffect(() => {
    if (reduceMotion) {
      progress.set(1)
      return
    }
    const controls = animate(progress, 1, {
      delay: DRAW_DELAY,
      duration: DRAW_DURATION,
      ease: [0.45, 0, 0.55, 1],
    })
    return () => controls.stop()
  }, [progress, reduceMotion])

  return (
    <div ref={frameRef} className="group/frame relative px-6 py-3 sm:px-10 sm:py-4">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.span
          className={cn(LINE, 'top-0 left-0 h-px w-full origin-left')}
          style={{ scaleX: top }}
        />
        <motion.span
          className={cn(LINE, 'top-0 right-0 h-full w-px origin-top')}
          style={{ scaleY: right }}
        />
        <motion.span
          className={cn(LINE, 'right-0 bottom-0 h-px w-full origin-right')}
          style={{ scaleX: bottom }}
        />
        <motion.span
          className={cn(LINE, 'bottom-0 left-0 h-full w-px origin-bottom')}
          style={{ scaleY: left }}
        />

        {CORNERS.map((corner, index) => (
          <Handle at={index * 0.25} className={corner} key={corner} progress={progress} />
        ))}

        <motion.span className={cn(PILL, 'top-full left-0 mt-1.5')} style={{ opacity: tagOpacity }}>
          h1
        </motion.span>
        <motion.span
          className={cn(PILL, 'top-full right-0 mt-1.5')}
          style={{ opacity: pillOpacity }}
        >
          {dimensions}
        </motion.span>
      </div>

      {children}
    </div>
  )
}
