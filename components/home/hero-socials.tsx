'use client'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SOCIAL_LINKS } from '@/data/social-links'

export function HeroSocials() {
  return (
    <nav aria-label="Social links" className="flex items-center gap-1">
      {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="group h-10 w-10 text-muted-foreground hover:text-foreground motion-safe:transition-[transform,color,background-color] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px motion-safe:active:scale-[0.985]"
              asChild
            >
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={label}
              >
                <Icon
                  className="size-4 transition-colors duration-150 group-hover:text-primary sm:size-5"
                  aria-hidden="true"
                />
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs font-medium">
            {label}
          </TooltipContent>
        </Tooltip>
      ))}
    </nav>
  )
}
