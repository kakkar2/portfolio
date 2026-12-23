import { IconArrowUpRight } from '@tabler/icons-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { ContributionAvatar } from '@/components/hero/contribution-avatar'
import { LocationChip } from '@/components/hero/location-chip'
import { RichBio } from '@/components/hero/rich-bio'
import { RingTooltip } from '@/components/hero/ring-tooltip'
import { HeroStatus } from '@/components/home/hero-status'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { siteConfig } from '@/config/site'
import { getServerTimestamp } from '@/lib/day-phase'
import { GITHUB_LOGIN, getGithubActivity } from '@/lib/github'
import { getContributions } from '@/lib/github/contributions'
import { cn } from '@/lib/utils'

import RoleFlip from '../common/role-flip'
import { HeroSocials } from '../home/hero-socials'

const REVEAL = 'motion-safe:animate-hero-in'

const stagger = (index: number): CSSProperties => ({
  animationDelay: `${index * 45}ms`,
})

export async function Hero() {
  const initialTimestamp = getServerTimestamp()
  const [activity, contributions] = await Promise.all([
    getGithubActivity(GITHUB_LOGIN),
    getContributions(siteConfig.githubLogin),
  ])

  const avatar = (
    <ContributionAvatar
      alt={siteConfig.avatar.alt}
      days={contributions?.days ?? null}
      objectPosition={siteConfig.avatar.objectPosition}
      src={siteConfig.avatar.src}
    />
  )

  return (
    <section aria-label="Introduction" className="relative pt-24 pb-8 md:pt-32" id="hero">
      <div
        aria-hidden="true"
        className={cn(
          'hero-grid pointer-events-none absolute inset-0 z-0',
          'motion-safe:animate-hero-fade'
        )}
      />

      <div className="relative z-10 flex flex-col items-start text-left">
        <div className="flex w-full flex-col items-center gap-5 text-center sm:w-auto sm:flex-row sm:items-center sm:gap-7 sm:text-left">
          {contributions ? <RingTooltip total={contributions.total}>{avatar}</RingTooltip> : avatar}

          <div className="flex flex-col items-center gap-2.5 sm:items-start">
            <h1
              className={cn(
                'text-3xl font-semibold tracking-tight text-balance',
                'text-foreground sm:text-5xl'
              )}
            >
              {siteConfig.name}
            </h1>

            <div className="flex justify-center sm:justify-start">
              <RoleFlip />
            </div>
          </div>
        </div>

        <div
          className={cn(REVEAL, 'mt-6 flex w-full flex-wrap items-center justify-between gap-3')}
          style={stagger(1)}
        >
          <LocationChip
            city={siteConfig.location.city}
            country={siteConfig.location.country}
            initialTimestamp={initialTimestamp}
            timeZone={siteConfig.location.timeZone}
          />
          {activity?.lastPush ? <HeroStatus lastPush={activity.lastPush} /> : null}
        </div>

        <div className={cn(REVEAL, 'mt-8')} style={stagger(2)}>
          <RichBio paragraphs={siteConfig.bioParagraphs} />
        </div>

        <div
          className={cn(
            REVEAL,
            'mt-7 flex w-full flex-col items-start gap-4',
            'sm:flex-row sm:items-center'
          )}
          style={stagger(4)}
        >
          <Button
            asChild
            className={cn(
              'group w-full sm:w-auto',
              'motion-safe:transition-[transform,background-color,border-color] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]',
              'motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px motion-safe:active:scale-[0.985]'
            )}
            variant="theme"
          >
            <Link href="/resume">
              View Resume
              <IconArrowUpRight
                aria-hidden="true"
                className={cn(
                  'ml-1.5 h-4 w-4',
                  'motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                  'motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
                )}
              />
            </Link>
          </Button>

          <Separator
            className="hidden data-vertical:h-5 data-vertical:self-auto sm:block"
            orientation="vertical"
          />

          <HeroSocials />
        </div>

        <div className={cn(REVEAL, 'mt-12 -mb-7 w-full')} style={stagger(6)}>
          <Separator variant="rail" />
        </div>
      </div>
    </section>
  )
}
