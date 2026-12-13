import { IconRss } from '@tabler/icons-react'
import type { Metadata } from 'next'

import { BlogList } from '@/components/blog/blog-list'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/config/site'
import { getBlogPosts } from '@/lib/mdx'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description: `Writing on open source, developer tooling, and web development by ${siteConfig.name}.`,
}

export default function BlogPage() {
  const posts = getBlogPosts()

  return (
    <main className="container mx-auto min-h-screen max-w-3xl px-5 pt-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Blog</h1>
          <p className="text-sm text-muted-foreground">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>

        <a
          aria-label="RSS feed"
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon' }),
            'h-9 w-9 text-muted-foreground hover:text-foreground'
          )}
          href="/blog/feed.xml"
          rel="noopener noreferrer"
          target="_blank"
        >
          <IconRss aria-hidden="true" size={16} />
        </a>
      </div>

      <BlogList posts={posts} />
    </main>
  )
}
