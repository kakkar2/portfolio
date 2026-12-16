'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type ReactNode, useEffect } from 'react'

import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import type { LinkPreview } from '@/config/site'
import { resolveStaticImage } from '@/lib/preview-images'
import { cn } from '@/lib/utils'

export const BIO_LINK_CLASS = cn(
  'text-foreground underline decoration-foreground/30 underline-offset-4',
  'transition-colors duration-150',
  'hover:decoration-foreground focus-visible:decoration-foreground'
)

type PreviewLinkProps = {
  href: string
  preview: LinkPreview
  children: ReactNode
}

export function PreviewLink({ href, preview, children }: PreviewLinkProps) {
  const isExternal = href.startsWith('http')
  const resolvedSrc = resolveStaticImage(preview.image.src)

  useEffect(() => {
    const img = new window.Image()
    img.src = `/_next/image?url=${encodeURIComponent(preview.image.src)}&w=640&q=75`
  }, [preview.image.src])

  return (
    <HoverCard closeDelay={80} openDelay={75}>
      <HoverCardTrigger asChild>
        {isExternal ? (
          <a className={BIO_LINK_CLASS} href={href} rel="noopener noreferrer" target="_blank">
            {children}
          </a>
        ) : (
          <Link className={BIO_LINK_CLASS} href={href}>
            {children}
          </Link>
        )}
      </HoverCardTrigger>
      <HoverCardContent
        align="center"
        className={cn(
          'w-60 rounded-2xl border border-border bg-popover p-1 shadow-lg',
          'motion-safe:duration-150 motion-safe:ease-out',
          'motion-reduce:animate-none motion-reduce:transition-none'
        )}
        collisionPadding={16}
        side="top"
        sideOffset={6}
      >
        <div
          className={cn('relative aspect-[2.15/1] w-full overflow-hidden', 'rounded-xl bg-muted')}
        >
          <Image
            alt={`Preview of ${preview.title}`}
            className="size-full object-cover"
            height={preview.image.height}
            placeholder={typeof resolvedSrc === 'string' ? 'empty' : 'blur'}
            sizes="240px"
            src={resolvedSrc}
            width={preview.image.width}
          />
        </div>
        <div className="px-2.5 py-2">
          <p className="text-sm font-medium text-foreground">{preview.title}</p>
          <p className="text-xs text-muted-foreground">{preview.host}</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
