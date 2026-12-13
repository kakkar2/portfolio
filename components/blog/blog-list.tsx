'use client'

import { IconSearch, IconX } from '@tabler/icons-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

import { Input } from '@/components/ui/input'
import type { BlogPostMeta } from '@/lib/mdx'
import { cn } from '@/lib/utils'

export function BlogList({ posts }: { posts: BlogPostMeta[] }) {
  const [query, setQuery] = useState('')

  const normalized = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    if (!normalized) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(normalized) ||
        post.description.toLowerCase().includes(normalized) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalized))
    )
  }, [posts, normalized])

  if (posts.length === 0) {
    return <p className="text-sm text-muted-foreground">No posts yet. Check back soon.</p>
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <label className="sr-only" htmlFor="blog-search">
          Search blog posts
        </label>
        <IconSearch
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          className="h-9 pr-9 pl-9"
          id="blog-search"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts by title, topic, or tag..."
          type="search"
          value={query}
        />
        {query ? (
          <button
            aria-label="Clear search"
            className={cn(
              'absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-0.5',
              'text-muted-foreground transition-colors hover:text-foreground',
              'focus-visible:outline-2 focus-visible:outline-ring'
            )}
            onClick={() => setQuery('')}
            type="button"
          >
            <IconX aria-hidden="true" className="size-4" />
          </button>
        ) : null}
      </div>

      {normalized ? (
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'} for &ldquo;{query.trim()}
          &rdquo;
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <div className="border-t border-border py-10 text-sm text-muted-foreground">
          <p>No posts match &ldquo;{query.trim()}&rdquo;.</p>
          <button
            className="mt-2 font-medium text-foreground underline underline-offset-4 hover:text-primary"
            onClick={() => setQuery('')}
            type="button"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border" role="list">
          {filtered.map((post) => (
            <article
              className="group relative border-border py-6 first:border-t"
              key={post.slug}
              role="listitem"
            >
              <Link
                aria-label={post.title}
                className="after:absolute after:inset-0 after:content-['']"
                href={`/blog/${post.slug}`}
              >
                <span className="sr-only">{post.title}</span>
              </Link>

              <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground/60">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <h2 className="mb-2 text-base font-medium text-foreground transition-colors group-hover:text-foreground/80">
                {post.title}
              </h2>

              <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>

              {post.tags.length > 0 && (
                <ul className="flex flex-wrap gap-1.5" role="list">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <span className="relative z-10 inline-flex items-center rounded-md border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
