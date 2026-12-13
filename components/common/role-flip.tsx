'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const ROLES = [
  'Frontend-Focused Full Stack Engineer',
  'Building things that live on the internet',
  'Obsessed with developer experience',
]

export default function RoleFlip() {
  const [index, setIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  return (
    <div
      style={{
        perspective: '2000px',
        perspectiveOrigin: 'center center',
      }}
      className="relative overflow-hidden"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.p
          key={ROLES[index]}
          initial={{
            y: 12,
            rotateX: -45,
            opacity: 0,
          }}
          animate={{
            y: 0,
            rotateX: 0,
            opacity: 1,
          }}
          exit={{
            y: -12,
            rotateX: 45,
            opacity: 0,
          }}
          transition={{
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            transformOrigin: 'center center',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="shimmer text-sm text-muted-foreground font-semibold sm:text-base"
        >
          {ROLES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
