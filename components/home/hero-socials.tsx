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
              className="group h-10 w-10 text-muted-foreground hover:text-foreground"
              asChild
            >
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={label}
              >
                <Icon
                  className="size-4 transition-colors duration-200 group-hover:text-primary sm:size-5"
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
