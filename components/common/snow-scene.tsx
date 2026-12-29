'use client'

import { useReducedMotion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { getSnowServerSnapshot, getSnowSnapshot, subscribeSnow } from '@/lib/snow'
import { cn } from '@/lib/utils'

type CharacterMood =
  'playing' | 'building' | 'celebrating' | 'reacting' | 'angry' | 'fleeing' | 'gone' | 'peeking'

interface Scoop {
  id: number
  xPercent: number
  createdAt: number
}

interface Puff {
  id: number
  x: number
  y: number
  dx: number
  dy: number
}

const SCOOP_LINES = ["Who's doing this?!", 'Hey, my snow!', 'Wait—who took that?']
const CHAT_LINES = ['Wanna help build?', 'Fresh powder!', 'So cozy out here!']
const HIT_LINES = ['Hey! Cold!!', 'Snowball fight?!', 'Whoa, nice aim!']

/**
 * Approximate snow surface height (in px from scene bottom) so the
 * character and props sit naturally on top of the deeper side snowbanks.
 */
function getSnowSurfaceBottomPx(xPercent: number): number {
  const clamped = Math.max(0, Math.min(100, xPercent))
  const edgeFactor = Math.pow(Math.abs(clamped - 50) / 50, 2)
  return Math.round(8 + edgeFactor * 14)
}

function getBuildOffsetPercent(): number {
  if (typeof window !== 'undefined' && window.innerWidth < 640) {
    return 12
  }
  return 5.5
}

/**
 * Interactive end-of-page winter scene placed right after the footer:
 * uneven side-piled snowdrift, snowy pine tree, snow-capped boulder & winterberry
 * bush, free-rollable growing snowball (throwable at the character),
 * handcrafted snowman, and a pixel-art winter character.
 */
export function SnowScene() {
  const enabled = useSyncExternalStore(subscribeSnow, getSnowSnapshot, getSnowServerSnapshot)
  const { resolvedTheme } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const isDark = resolvedTheme === 'dark'

  const [mood, setMood] = useState<CharacterMood>('playing')
  const [charX, setCharX] = useState(26)
  const [facing, setFacing] = useState<'left' | 'right'>('right')
  const [fleeSide, setFleeSide] = useState<'left' | 'right'>('left')
  const [snowmanX, setSnowmanX] = useState(72)
  const [snowmanStage, setSnowmanStage] = useState<0 | 1 | 2 | 3>(0)
  const [scoops, setScoops] = useState<Scoop[]>([])
  const [puffs, setPuffs] = useState<Puff[]>([])
  const [stepFrame, setStepFrame] = useState(0)
  const [bubbleText, setBubbleText] = useState<string | null>(null)

  // Natural props & free-rollable snowball state
  const [treeShaking, setTreeShaking] = useState(false)
  const [bushShaking, setBushShaking] = useState(false)
  const [snowballX, setSnowballX] = useState(48)
  const [snowballSize, setSnowballSize] = useState(14) // grows 14 -> 34 as rolled
  const [snowballAngle, setSnowballAngle] = useState(0)
  const [isDraggingBall, setIsDraggingBall] = useState(false)

  const sceneRef = useRef<HTMLElement | null>(null)
  const dragStartRef = useRef<{
    startX: number
    startPercent: number
    moved: boolean
    lastPercent: number
  } | null>(null)

  const moodRef = useRef(mood)
  const charXRef = useRef(charX)
  const fleeSideRef = useRef(fleeSide)
  const snowmanXRef = useRef(snowmanX)
  const snowmanStageRef = useRef(snowmanStage)
  const bubbleTimerRef = useRef<number | null>(null)

  useEffect(() => {
    moodRef.current = mood
    charXRef.current = charX
    fleeSideRef.current = fleeSide
    snowmanXRef.current = snowmanX
    snowmanStageRef.current = snowmanStage
  }, [mood, charX, fleeSide, snowmanX, snowmanStage])

  const showBubble = useCallback((text: string, durationMs = 2000) => {
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current)
    }
    setBubbleText(text)
    if (durationMs > 0) {
      bubbleTimerRef.current = window.setTimeout(() => {
        setBubbleText(null)
        bubbleTimerRef.current = null
      }, durationMs)
    }
  }, [])

  // Reset scene whenever snow is re-enabled
  useEffect(() => {
    if (!enabled) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMood('playing')
    setCharX(26)
    setFacing('right')
    setFleeSide('left')
    setSnowmanX(72)
    setSnowmanStage(0)
    setScoops([])
    setPuffs([])
    setBubbleText(null)
    setSnowballX(48)
    setSnowballSize(14)
    setSnowballAngle(0)
  }, [enabled])

  const spawnPuffs = useCallback((clientX: number, clientY: number, count = 8) => {
    const now = Date.now()
    const next: Puff[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
      const dist = 14 + Math.random() * 26
      return {
        id: now + i + Math.random(),
        x: clientX,
        y: clientY,
        dx: Math.cos(angle) * dist,
        dy: -Math.abs(Math.sin(angle) * dist) - 8,
      }
    })
    setPuffs((prev) => [...prev.slice(-16), ...next])
    window.setTimeout(() => {
      setPuffs((prev) => prev.filter((p) => !next.some((n) => n.id === p.id)))
    }, 550)
  }, [])

  // Gently refill old snow scoops after 14s
  useEffect(() => {
    if (scoops.length === 0) return
    const timer = window.setInterval(() => {
      const cutoff = Date.now() - 14000
      setScoops((prev) => prev.filter((s) => s.createdAt > cutoff))
    }, 2000)
    return () => window.clearInterval(timer)
  }, [scoops.length])

  // After running off-screen, wait a few seconds, then peek back in to investigate
  useEffect(() => {
    if (!enabled || prefersReducedMotion || mood !== 'gone') return

    const peekTimer = window.setTimeout(() => {
      const side = fleeSideRef.current
      setFacing(side === 'left' ? 'right' : 'left')
      setCharX(side === 'left' ? 2 : 98)
      setMood('peeking')
      showBubble('Anyone still there...?', 2400)
    }, 5000)

    return () => window.clearTimeout(peekTimer)
  }, [enabled, prefersReducedMotion, mood, showBubble])

  // While peeking, look around briefly, then walk back in to build a new snowman
  useEffect(() => {
    if (!enabled || prefersReducedMotion || mood !== 'peeking') return

    const returnTimer = window.setTimeout(() => {
      const nextSpot =
        Math.random() < 0.5
          ? Math.round(24 + Math.random() * 14)
          : Math.round(66 + Math.random() * 16)
      setSnowmanX(nextSpot)
      setMood('playing')
      showBubble('Time to rebuild!', 1800)
    }, 2600)

    return () => window.clearTimeout(returnTimer)
  }, [enabled, prefersReducedMotion, mood, showBubble])

  // Character autonomous AI loop
  useEffect(() => {
    if (!enabled || prefersReducedMotion) return

    const interval = window.setInterval(() => {
      const currentMood = moodRef.current
      if (
        currentMood === 'gone' ||
        currentMood === 'peeking' ||
        currentMood === 'angry' ||
        currentMood === 'reacting'
      ) {
        return
      }

      if (currentMood === 'fleeing') {
        const fleeLeft = fleeSideRef.current === 'left'
        setFacing(fleeLeft ? 'left' : 'right')
        setStepFrame((b) => (b + 1) % 2)
        setCharX((prev) => {
          const next = fleeLeft ? prev - 4.8 : prev + 4.8
          if (next <= -8 || next >= 108) {
            setMood('gone')
            setBubbleText(null)
          }
          return next
        })
        return
      }

      if (currentMood === 'playing') {
        const offset = getBuildOffsetPercent()
        const target =
          snowmanXRef.current < 30 ? snowmanXRef.current + offset : snowmanXRef.current - offset
        const diff = target - charXRef.current
        if (Math.abs(diff) < 2.8) {
          setFacing(target > snowmanXRef.current ? 'left' : 'right')
          setMood('building')
          return
        }
        setFacing(diff > 0 ? 'right' : 'left')
        setStepFrame((b) => (b + 1) % 2)
        setCharX((prev) => prev + Math.sign(diff) * Math.min(2.1, Math.abs(diff)))
        return
      }

      if (currentMood === 'building') {
        setStepFrame((b) => (b + 1) % 2)
        if (snowmanStageRef.current < 3) {
          if (Math.random() < 0.28) {
            setSnowmanStage((s) => {
              const next = s < 3 ? ((s + 1) as 0 | 1 | 2 | 3) : s
              if (next === 3) {
                showBubble('Ta-da!', 1800)
              }
              return next
            })
          }
        } else {
          setMood('celebrating')
        }
        return
      }

      if (currentMood === 'celebrating') {
        setStepFrame((b) => (b + 1) % 2)
      }
    }, 180)

    return () => window.clearInterval(interval)
  }, [enabled, prefersReducedMotion, showBubble])

  const triggerCharacterHit = useCallback(
    (impactX: number, impactY: number, fromX: number) => {
      spawnPuffs(impactX, impactY, 11)
      if (
        moodRef.current !== 'gone' &&
        moodRef.current !== 'fleeing' &&
        moodRef.current !== 'angry'
      ) {
        setFacing(fromX < charXRef.current ? 'left' : 'right')
        setMood('reacting')
        showBubble(HIT_LINES[Math.floor(Math.random() * HIT_LINES.length)], 1700)
        window.setTimeout(() => {
          setMood((m) =>
            m === 'reacting' ? (snowmanStageRef.current >= 3 ? 'celebrating' : 'playing') : m
          )
        }, 1250)
      }
    },
    [showBubble, spawnPuffs]
  )

  const handleSnowClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const xPercent = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100))

    setScoops((prev) => [
      ...prev.slice(-7),
      { id: Date.now() + Math.random(), xPercent, createdAt: Date.now() },
    ])
    spawnPuffs(e.clientX, e.clientY, 6)

    if (mood !== 'gone' && mood !== 'peeking' && mood !== 'angry' && mood !== 'fleeing') {
      setFacing(xPercent < charX ? 'left' : 'right')
      setMood('reacting')
      showBubble(SCOOP_LINES[Math.floor(Math.random() * SCOOP_LINES.length)], 1600)
      window.setTimeout(() => {
        setMood((m) =>
          m === 'reacting' ? (snowmanStageRef.current >= 3 ? 'celebrating' : 'playing') : m
        )
      }, 1250)
    }
  }

  const handleCharacterClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (mood === 'gone' || mood === 'fleeing' || mood === 'angry') return
    showBubble(CHAT_LINES[Math.floor(Math.random() * CHAT_LINES.length)], 1800)
  }

  const handleTreeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setTreeShaking(true)
    spawnPuffs(e.clientX, e.clientY - 12, 9)
    window.setTimeout(() => setTreeShaking(false), 450)
    if (mood !== 'gone' && mood !== 'fleeing' && mood !== 'angry') {
      setFacing('left')
      showBubble('Snowfall!', 1300)
    }
  }

  const handleBushClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setBushShaking(true)
    spawnPuffs(e.clientX, e.clientY - 6, 7)
    window.setTimeout(() => setBushShaking(false), 420)
    if (mood !== 'gone' && mood !== 'fleeing' && mood !== 'angry') {
      showBubble('Winter berries!', 1300)
    }
  }

  // Free-roll snowball by dragging, or quick-tap to throw it at the character
  const handleBallPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDraggingBall(true)
    dragStartRef.current = {
      startX: e.clientX,
      startPercent: snowballX,
      moved: false,
      lastPercent: snowballX,
    }
  }

  const handleBallPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingBall || !dragStartRef.current || !sceneRef.current) return

    const rect = sceneRef.current.getBoundingClientRect()
    const deltaPx = e.clientX - dragStartRef.current.startX
    if (Math.abs(deltaPx) > 5) {
      dragStartRef.current.moved = true
    }

    const nextPercent = Math.max(
      4,
      Math.min(96, dragStartRef.current.startPercent + (deltaPx / rect.width) * 100)
    )
    const stepDelta = Math.abs(nextPercent - dragStartRef.current.lastPercent)
    dragStartRef.current.lastPercent = nextPercent

    setSnowballX(nextPercent)
    setSnowballAngle((a) => a + (e.movementX || 0) * 5)
    if (stepDelta > 0.25) {
      setSnowballSize((s) => Math.min(34, s + stepDelta * 0.35))
    }
  }

  const handleBallPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingBall || !dragStartRef.current) return
    const { moved, startPercent } = dragStartRef.current
    setIsDraggingBall(false)
    dragStartRef.current = null

    if (!moved) {
      // Quick tap: throw the snowball directly at the character!
      const targetX = charXRef.current
      const startX = snowballX
      setSnowballX(targetX)
      setSnowballAngle((a) => a + (targetX > startX ? 240 : -240))

      window.setTimeout(() => {
        if (!sceneRef.current) return
        const rect = sceneRef.current.getBoundingClientRect()
        const impactClientX = rect.left + (targetX / 100) * rect.width
        const impactClientY = rect.bottom - getSnowSurfaceBottomPx(targetX) - 18
        triggerCharacterHit(impactClientX, impactClientY, startX)
        // Reset snowball to a fresh small ball after impact
        setSnowballSize(14)
        setSnowballX(targetX > 50 ? 36 : 58)
      }, 280)
      return
    }

    // If rolled directly into the character, trigger a snow-hit reaction!
    if (Math.abs(snowballX - charXRef.current) < 5.5) {
      triggerCharacterHit(e.clientX, e.clientY, startPercent)
      setSnowballSize(14)
    }
  }

  const handleDestroySnowman = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (snowmanStage === 0) return

    spawnPuffs(e.clientX, e.clientY, 14)
    setSnowmanStage(0)
    const side: 'left' | 'right' = charX < 50 ? 'left' : 'right'
    setFleeSide(side)
    setFacing(side)
    setMood('angry')
    showBubble('Someone destroyed my snowman!', 1200)

    window.setTimeout(() => {
      setMood((m) => {
        if (m !== 'angry') return m
        showBubble('Run!!', 1400)
        return 'fleeing'
      })
    }, 1150)
  }

  if (!mounted || !enabled) return null

  const isWalking = mood === 'playing' || mood === 'fleeing' || mood === 'building'
  const bubbleAlignClass =
    charX < 20
      ? 'left-0 translate-x-0'
      : charX > 80
        ? 'right-0 translate-x-0'
        : 'left-1/2 -translate-x-1/2'

  return (
    <>
      {/* Snow scatter puffs */}
      {puffs.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          style={{
            left: p.x,
            top: p.y,
            transform: `translate(${p.dx}px, ${p.dy}px)`,
          }}
          className={cn(
            'pointer-events-none fixed z-40 size-1.5 rounded-full opacity-0 transition-all duration-500 ease-out',
            isDark ? 'bg-slate-100' : 'bg-slate-400'
          )}
        />
      ))}

      {/* End-of-page interactive snowdrift + natural winter props + pixel character */}
      <section
        ref={sceneRef}
        aria-label="Interactive winter snow scene"
        className="relative w-full overflow-x-clip pt-5 sm:pt-6"
      >
        {/* Clickable uneven snowdrift (behind props & character): higher on sides, lower in center */}
        <div
          onClick={handleSnowClick}
          role="presentation"
          title="Click snow to scoop"
          className="pointer-events-auto relative z-0 cursor-pointer overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="block h-9 w-full sm:h-11 md:h-13"
          >
            <defs>
              <filter id="snow-grain" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.75"
                  numOctaves="2"
                  seed="4"
                  result="noise"
                />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.72  0 0 0 0 0.76  0 0 0 0 0.84  0 0 0 0.08 0"
                  in="noise"
                  result="tintedNoise"
                />
                <feComposite
                  in="tintedNoise"
                  in2="SourceAlpha"
                  operator="in"
                  result="clippedNoise"
                />
                <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply" />
              </filter>

              <linearGradient id="snow-back-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDark ? '#d8dde6' : '#dce6f2'} stopOpacity="0.9" />
                <stop offset="100%" stopColor={isDark ? '#c3cad6' : '#cbd8e8'} stopOpacity="0.94" />
              </linearGradient>

              <linearGradient id="snow-front-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDark ? '#f1f3f7' : '#f4f7fb'} stopOpacity="0.96" />
                <stop offset="100%" stopColor={isDark ? '#e3e7ee' : '#e7eef7'} stopOpacity="0.98" />
              </linearGradient>

              <mask id="snow-scoop-mask">
                <rect x="0" y="0" width="1440" height="84" fill="white" />
                {scoops.map((s) => (
                  <ellipse
                    key={s.id}
                    cx={(s.xPercent / 100) * 1440}
                    cy="48"
                    rx="36"
                    ry="24"
                    fill="black"
                  />
                ))}
              </mask>
            </defs>

            <g mask="url(#snow-scoop-mask)">
              <path
                d="M0,22 C90,10 175,38 280,44 C385,50 470,66 590,64 C710,62 790,70 910,64 C1020,58 1110,44 1210,36 C1305,28 1375,10 1440,20 L1440,84 L0,84 Z"
                fill="url(#snow-back-grad)"
                filter="url(#snow-grain)"
              />

              <path
                d="M0,14 C75,32 155,18 245,42 C335,64 435,68 555,70 C675,72 785,68 900,70 C1015,72 1105,56 1205,40 C1295,25 1370,34 1440,12 L1440,84 L0,84 Z"
                fill="url(#snow-front-grad)"
                stroke={isDark ? 'rgba(255,255,255,0.24)' : 'rgba(148,163,184,0.34)'}
                strokeWidth="1"
                filter="url(#snow-grain)"
              />
            </g>
          </svg>
        </div>

        {/* Left Prop 1: Snowy Pixel Pine Tree (click to shake snow) */}
        <button
          type="button"
          onClick={handleTreeClick}
          aria-label="Snowy pine tree (click to shake snow)"
          title="Click to shake snow off tree"
          style={{ left: '7%', bottom: `${getSnowSurfaceBottomPx(7)}px` }}
          className={cn(
            'pointer-events-auto absolute z-10 -translate-x-1/2 cursor-pointer transition-transform duration-150 hover:scale-105',
            treeShaking && 'rotate-3 scale-105'
          )}
        >
          <svg width="34" height="46" viewBox="0 0 34 46" fill="none" aria-hidden="true">
            <rect x="14" y="36" width="6" height="8" fill="#78350f" />
            <rect x="17" y="36" width="3" height="8" fill="#451a03" />
            <path d="M4 36 L17 20 L30 36 Z" fill="#15803d" />
            <path d="M17 20 L30 36 L17 36 Z" fill="#166534" />
            <path d="M7 26 L17 11 L27 26 Z" fill="#16a34a" />
            <path d="M17 11 L27 26 L17 26 Z" fill="#15803d" />
            <path d="M10 16 L17 4 L24 16 Z" fill="#22c55e" />
            <path d="M12 13 L17 4 L22 13 Q17 15 12 13 Z" fill="#f8fafc" />
            <path d="M8 25 L12 20 Q17 23 22 20 L26 25 Q17 27 8 25 Z" fill="#f1f5f9" />
          </svg>
        </button>

        {/* Left Prop 2: Natural Snow-Capped Boulder & Winterberry Bush */}
        <button
          type="button"
          onClick={handleBushClick}
          aria-label="Snowy boulder and winterberry bush"
          title="Click to shake snow off bush"
          style={{ left: '15.5%', bottom: `${getSnowSurfaceBottomPx(15.5)}px` }}
          className={cn(
            'pointer-events-auto absolute z-10 -translate-x-1/2 cursor-pointer transition-transform duration-150 hover:scale-105',
            bushShaking && '-rotate-3 scale-105'
          )}
        >
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true">
            {/* Twigs */}
            <path
              d="M17 17 L22 7 M19 14 L25 11 M16 15 L14 8"
              stroke={isDark ? '#a8a29e' : '#78716c'}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Red winterberries */}
            <circle cx="22" cy="7" r="1.6" fill="#e11d48" />
            <circle cx="25" cy="11" r="1.4" fill="#f43f5e" />
            <circle cx="14" cy="8" r="1.5" fill="#e11d48" />
            {/* Boulder */}
            <path d="M3 22 C3 15 8 12 14 13 C19 14 22 17 22 22 Z" fill="#64748b" />
            <path d="M14 13 C19 14 22 17 22 22 L14 22 Z" fill="#475569" />
            {/* Snow cap on boulder */}
            <path d="M5 16 C7 12.5 12 11.8 16 13.5 C13 15.5 8 16.5 5 16 Z" fill="#f8fafc" />
          </svg>
        </button>

        {/* Free-Rollable & Growing Snowball (drag to roll/grow, tap to throw at character) */}
        <button
          type="button"
          onPointerDown={handleBallPointerDown}
          onPointerMove={handleBallPointerMove}
          onPointerUp={handleBallPointerUp}
          onPointerCancel={handleBallPointerUp}
          aria-label="Snowball (drag to roll and grow, tap to throw at character)"
          title="Drag to roll & grow • Tap to throw"
          style={{
            left: `${snowballX}%`,
            bottom: `${getSnowSurfaceBottomPx(snowballX)}px`,
            touchAction: 'none',
          }}
          className={cn(
            'pointer-events-auto absolute z-10 -translate-x-1/2 select-none',
            isDraggingBall
              ? 'cursor-grabbing scale-105'
              : 'cursor-grab transition-[left,bottom] duration-300 ease-out hover:scale-110'
          )}
        >
          <svg
            width={Math.round(snowballSize)}
            height={Math.round(snowballSize)}
            viewBox="0 0 24 24"
            fill="none"
            style={{ transform: `rotate(${snowballAngle}deg)` }}
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10.5"
              fill={isDark ? '#f1f5f9' : '#ffffff'}
              stroke={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(148,163,184,0.55)'}
              strokeWidth="1.2"
            />
            <circle cx="8.5" cy="8.5" r="2.2" fill="#ffffff" opacity="0.85" />
            <circle cx="15" cy="14.5" r="1.3" fill={isDark ? '#cbd5e1' : '#e2e8f0'} />
          </svg>
        </button>

        {/* Handcrafted Snowman */}
        {snowmanStage > 0 && (
          <button
            type="button"
            onClick={handleDestroySnowman}
            aria-label="Snowman (click to knock down)"
            title="Click to knock down snowman"
            style={{
              left: `${snowmanX}%`,
              bottom: `${getSnowSurfaceBottomPx(snowmanX)}px`,
            }}
            className="pointer-events-auto absolute z-10 -translate-x-1/2 cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95"
          >
            <svg width="42" height="54" viewBox="0 0 42 54" fill="none" aria-hidden="true">
              <ellipse
                cx="21"
                cy="50"
                rx="13"
                ry="2.5"
                fill={isDark ? 'rgba(15,23,42,0.22)' : 'rgba(100,116,139,0.18)'}
              />

              {snowmanStage >= 1 && (
                <path
                  d="M10.5,41.5 C9.8,35.5 14,30.5 21,30.5 C28,30.5 32.2,35.5 31.5,41.5 C31,46.8 26.8,49.8 21,49.8 C15.2,49.8 11,46.8 10.5,41.5 Z"
                  fill={isDark ? '#eef2f7' : '#f8fafc'}
                  stroke={isDark ? 'rgba(255,255,255,0.32)' : 'rgba(148,163,184,0.45)'}
                  strokeWidth="1"
                />
              )}

              {snowmanStage >= 2 && (
                <>
                  <path
                    d="M13 27 L5 22 M7.5 23.6 L5.2 20.5 M29 27 L37 22 M34.5 23.6 L36.8 20.5"
                    stroke={isDark ? '#a1887f' : '#785a46'}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13,27 C12.6,22.2 16,19 21,19 C26,19 29.4,22.2 29,27 C28.6,31.2 25.4,33.5 21,33.5 C16.6,33.5 13.4,31.2 13,27 Z"
                    fill={isDark ? '#f4f7fb' : '#ffffff'}
                    stroke={isDark ? 'rgba(255,255,255,0.32)' : 'rgba(148,163,184,0.45)'}
                    strokeWidth="1"
                  />
                  <circle cx="21" cy="24.5" r="1" fill="#334155" />
                  <circle cx="21" cy="28.2" r="1" fill="#334155" />
                </>
              )}

              {snowmanStage >= 3 && (
                <>
                  <path
                    d="M15.2 19.6 Q21 21.8 26.8 19.6"
                    stroke="#e11d48"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24.2 20.4 L26 25.5"
                    stroke="#be123c"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="21"
                    cy="14.2"
                    r="5.6"
                    fill="#ffffff"
                    stroke={isDark ? 'rgba(255,255,255,0.35)' : 'rgba(148,163,184,0.5)'}
                    strokeWidth="1"
                  />
                  <circle cx="19" cy="13.2" r="0.85" fill="#1e293b" />
                  <circle cx="23" cy="13.2" r="0.85" fill="#1e293b" />
                  <path
                    d="M19.2 16.4 Q21 17.5 22.8 16.4"
                    stroke="#334155"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                  <path d="M21 14.3 L25.6 15.1 L21 15.9 Z" fill="#f97316" />
                  <path
                    d="M14.5 9.2 L27.5 9.2"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <rect x="17" y="4" width="8" height="5" rx="1" fill="#1e293b" />
                  <rect x="17" y="7.4" width="8" height="1.2" fill="#e11d48" />
                </>
              )}
            </svg>
          </button>
        )}

        {/* Detailed Pixel-Art Winter Developer Character */}
        {mood !== 'gone' && (
          <button
            type="button"
            onClick={handleCharacterClick}
            aria-label="Winter character"
            style={{
              left: `${charX}%`,
              bottom: `${getSnowSurfaceBottomPx(charX)}px`,
              transform: `translateX(-50%) translateY(${
                mood === 'celebrating'
                  ? stepFrame === 1
                    ? -4
                    : 0
                  : isWalking && stepFrame === 1
                    ? -2
                    : 0
              }px)`,
            }}
            className={cn(
              'pointer-events-auto absolute z-10 cursor-pointer transition-[left,bottom,transform] ease-linear',
              mood === 'fleeing' ? 'duration-150' : 'duration-200'
            )}
          >
            {/* Speech bubble */}
            {bubbleText && (
              <span
                className={cn(
                  'pointer-events-none absolute -top-7 z-30 max-w-[calc(100vw-24px)] truncate whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium leading-tight shadow-sm sm:text-[11px]',
                  bubbleAlignClass,
                  mood === 'angry' || mood === 'fleeing'
                    ? 'bg-rose-500 text-white'
                    : isDark
                      ? 'border border-slate-700 bg-slate-900/95 text-slate-100'
                      : 'border border-slate-200 bg-white/95 text-slate-800'
                )}
              >
                {bubbleText}
              </span>
            )}

            {/* Pixel-art Lalit character (matched to /lalit-avatar.webp) */}
            <svg
              width="38"
              height="48"
              viewBox="0 0 32 42"
              fill="none"
              style={{ transform: `scaleX(${facing === 'left' ? -1 : 1})` }}
              aria-hidden="true"
            >
              <ellipse
                cx="16"
                cy="40"
                rx="8"
                ry="1.8"
                fill={isDark ? 'rgba(15,23,42,0.28)' : 'rgba(100,116,139,0.22)'}
              />

              {/* Pixel shoes with stride */}
              <rect
                x={isWalking && stepFrame === 1 ? '9' : '11'}
                y="35"
                width="4"
                height="4"
                fill="#09090b"
              />
              <rect
                x={isWalking && stepFrame === 1 ? '19' : '17'}
                y="35"
                width="4"
                height="4"
                fill="#09090b"
              />
              {/* Dark trousers */}
              <rect x="11" y="30" width="4" height="5" fill="#1e293b" />
              <rect x="17" y="30" width="4" height="5" fill="#0f172a" />

              {/* Navy blazer + light-blue collared shirt */}
              <rect x="9" y="20" width="5" height="10" fill="#2c3e55" />
              <rect x="18" y="20" width="5" height="10" fill="#243347" />
              <rect x="14" y="20" width="4" height="10" fill="#93c5fd" />
              <rect x="15" y="20" width="2" height="10" fill="#bfdbfe" />

              {/* Arms + hands */}
              <rect
                x="6"
                y={mood === 'angry' || mood === 'celebrating' ? '15' : '21'}
                width="3"
                height="7"
                fill="#2c3e55"
              />
              <rect
                x="6"
                y={mood === 'angry' || mood === 'celebrating' ? '13' : '27'}
                width="3"
                height="2.5"
                fill="#d99b66"
              />
              <rect
                x="23"
                y={mood === 'angry' || mood === 'celebrating' ? '15' : '21'}
                width="3"
                height="7"
                fill="#243347"
              />
              <rect
                x="23"
                y={mood === 'angry' || mood === 'celebrating' ? '13' : '27'}
                width="3"
                height="2.5"
                fill="#d99b66"
              />

              {/* Neck */}
              <rect x="14" y="18" width="4" height="2" fill="#c48550" />

              {/* Face (warm medium skin tone) */}
              <rect x="10" y="7" width="12" height="11" fill="#d99b66" />
              <rect x="20" y="7" width="2" height="11" fill="#c48550" />

              {/* Tousled dark-brown hair + textured fringe */}
              <rect x="10" y="3" width="12" height="4" fill="#29201b" />
              <rect x="9" y="5" width="2" height="5" fill="#29201b" />
              <rect x="21" y="5" width="2" height="5" fill="#1c1613" />
              <rect x="12" y="2" width="6" height="2" fill="#3a2d26" />
              <rect x="11" y="6" width="3" height="2" fill="#29201b" />
              <rect x="16" y="6" width="3" height="1.5" fill="#29201b" />

              {/* Rosy cheeks when angry */}
              {mood === 'angry' && (
                <>
                  <rect x="10.5" y="13" width="2" height="1.2" fill="#ef4444" />
                  <rect x="19.5" y="13" width="2" height="1.2" fill="#ef4444" />
                </>
              )}

              {/* Prominent dark eyebrows & expressive eyes */}
              {mood === 'angry' ? (
                <>
                  <rect x="11.5" y="9" width="3" height="1" fill="#1c1613" />
                  <rect x="17.5" y="9" width="3" height="1" fill="#1c1613" />
                  <rect x="12" y="10.5" width="2" height="2" fill="#1c1613" />
                  <rect x="18" y="10.5" width="2" height="2" fill="#1c1613" />
                </>
              ) : (
                <>
                  <rect x="11.5" y="9" width="3" height="1" fill="#1c1613" />
                  <rect x="17.5" y="9" width="3" height="1" fill="#1c1613" />
                  <rect x="12" y="10.5" width="2" height="2" fill="#1c1613" />
                  <rect x="18" y="10.5" width="2" height="2" fill="#1c1613" />
                </>
              )}

              {/* Round silver wire-frame glasses */}
              <rect x="11" y="10" width="4" height="3.5" stroke="#cbd5e1" strokeWidth="0.7" />
              <rect x="17" y="10" width="4" height="3.5" stroke="#cbd5e1" strokeWidth="0.7" />
              <rect x="15" y="11" width="2" height="0.8" fill="#cbd5e1" />

              {/* Neat full beard + mustache + mouth */}
              <rect x="10" y="14" width="12" height="4" fill="#29201b" />
              <rect x="11" y="17.5" width="10" height="1.5" fill="#1c1613" />
              <rect x="13" y="14" width="6" height="1.2" fill="#1c1613" />
              <rect
                x={mood === 'reacting' || mood === 'peeking' ? '15' : '14'}
                y="15.5"
                width={mood === 'reacting' || mood === 'peeking' ? '2' : '4'}
                height="1"
                fill="#d99b66"
              />
            </svg>
          </button>
        )}
      </section>
    </>
  )
}
