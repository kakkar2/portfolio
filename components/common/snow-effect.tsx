'use client'

import { useReducedMotion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { getSnowServerSnapshot, getSnowSnapshot, subscribeSnow } from '@/lib/snow'
import { cn } from '@/lib/utils'

interface Flake {
  x: number
  y: number
  radius: number
  speedY: number
  drift: number
  phase: number
  phaseSpeed: number
  opacity: number
}

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const depth = Math.random()
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -8 - Math.random() * 24,
    radius: 0.9 + depth * 1.5,
    speedY: 16 + depth * 26, // px/sec — slow, quiet drift
    drift: 6 + depth * 12,
    phase: Math.random() * Math.PI * 2,
    phaseSpeed: 0.4 + Math.random() * 0.6,
    opacity: 0.22 + depth * 0.55,
  }
}

/**
 * Global winter atmosphere overlay: sparse canvas snowfall and a subtle
 * grainy bottom-edge snowdrift, theme-aware and reduced-motion safe.
 */
export function SnowEffect() {
  const enabled = useSyncExternalStore(subscribeSnow, getSnowSnapshot, getSnowServerSnapshot)
  const { resolvedTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.dataset.snow = enabled ? 'on' : 'off'
  }, [mounted, enabled])

  const isDark = resolvedTheme === 'dark'

  useEffect(() => {
    if (!mounted || !enabled) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    // Ultra-calm, sparse flake count (~10 on mobile, ~24 on desktop)
    const count = Math.min(24, Math.max(10, Math.floor((width * height) / 72000)))
    const flakes: Flake[] = Array.from({ length: count }, () => createFlake(width, height, true))

    const flakeRgb = isDark ? '240, 244, 250' : '118, 138, 166'

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${flakeRgb}, ${f.opacity})`
        ctx.fill()
      }
    }

    if (prefersReducedMotion) {
      drawStaticFrame()
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height)

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]
          f.phase += f.phaseSpeed * dt
          f.y += f.speedY * dt
          f.x += Math.sin(f.phase) * f.drift * dt

          if (f.y > height + 10) {
            flakes[i] = createFlake(width, height, false)
            continue
          }
          if (f.x > width + 10) f.x = -10
          if (f.x < -10) f.x = width + 10

          ctx.beginPath()
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${flakeRgb}, ${f.opacity})`
          ctx.fill()
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [mounted, enabled, isDark, prefersReducedMotion])

  if (!mounted) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-30 transition-opacity duration-300',
        enabled ? 'opacity-100' : 'opacity-0'
      )}
    />
  )
}
