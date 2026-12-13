import Link from 'next/link'

import { BIO_LINK_CLASS, PreviewLink } from '@/components/hero/preview-link'
import type { BioParagraph } from '@/config/site'
import { cn } from '@/lib/utils'

export function RichBio({ paragraphs }: { paragraphs: BioParagraph[] }) {
  return (
    <div className={cn('max-w-2xl space-y-4 text-base leading-relaxed', 'text-muted-foreground')}>
      {paragraphs.map((paragraph, pIndex) => (
        <p key={pIndex}>
          {paragraph.map((segment, sIndex) => {
            if (typeof segment === 'string') {
              return segment
            }
            if (segment.type === 'emphasis') {
              return (
                <span className="font-medium text-foreground" key={sIndex}>
                  {segment.text}
                </span>
              )
            }
            if (segment.preview) {
              return (
                <PreviewLink href={segment.href} key={sIndex} preview={segment.preview}>
                  {segment.text}
                </PreviewLink>
              )
            }
            if (segment.href.startsWith('http')) {
              return (
                <a
                  className={BIO_LINK_CLASS}
                  href={segment.href}
                  key={sIndex}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {segment.text}
                </a>
              )
            }
            return (
              <Link className={BIO_LINK_CLASS} href={segment.href} key={sIndex}>
                {segment.text}
              </Link>
            )
          })}
        </p>
      ))}
    </div>
  )
}
