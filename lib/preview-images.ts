import type { StaticImageData } from 'next/image'

import lalitAvatar from '@/public/lalit-avatar.webp'
import blogPlatformPreview from '@/public/previews/blog-platform.webp'
import cfgGeneratorPreview from '@/public/previews/cfg-generator.webp'
import createDxkitPreview from '@/public/previews/create-dxkit.webp'

const STATIC_IMAGES: Record<string, StaticImageData> = {
  '/lalit-avatar.webp': lalitAvatar,
  '/previews/blog-platform.webp': blogPlatformPreview,
  '/previews/cfg-generator.webp': cfgGeneratorPreview,
  '/previews/create-dxkit.webp': createDxkitPreview,
}

export function resolveStaticImage(src: string): StaticImageData | string {
  return STATIC_IMAGES[src] ?? src
}
