import { siteConfig } from '@/config/site'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { getBlogPosts } from '@/lib/mdx'

export const dynamic = 'force-static'

export function GET() {
  const posts = getBlogPosts()
  const baseUrl = siteConfig.url.replace(/\/$/, '')

  const lines: string[] = [
    `# ${siteConfig.name} — ${siteConfig.role}`,
    '',
    `> ${siteConfig.bio}`,
    '',
    `Location: ${siteConfig.location.city}, ${siteConfig.location.country}`,
    '',
    '## Pages',
    `- [Home](${baseUrl}/): Overview, GitHub activity, and selected work.`,
    `- [Work](${baseUrl}/work): Professional experience and roles.`,
    `- [Projects](${baseUrl}/projects): Open-source and personal software projects.`,
    `- [Blog](${baseUrl}/blog): Articles on open source, developer tooling, and web engineering.`,
    `- [Resume](${baseUrl}/resume): Resume and background.`,
    '',
    '## Projects',
    ...projects.map((project) => {
      const link = project.links.live ?? project.links.npm ?? project.links.github
      const label = link ? `[${project.name}](${link})` : project.name
      return `- ${label}: ${project.description} (${project.tech.join(', ')})`
    }),
    '',
    '## Experience',
    ...experiences.flatMap((item) =>
      item.positions.map((pos) => {
        const end = pos.employmentPeriod.end ?? 'Present'
        return `- ${pos.title} at ${item.companyName} (${pos.employmentPeriod.start} – ${end})`
      })
    ),
    '',
    '## Blog Posts',
    ...posts.map(
      (post) =>
        `- [${post.title}](${baseUrl}/blog/${post.slug}): ${post.description} (${post.date})`
    ),
    '',
    '## Links',
    `- GitHub: ${siteConfig.links.github}`,
    `- LinkedIn: ${siteConfig.links.linkedin}`,
    `- X / Twitter: ${siteConfig.links.twitter}`,
    `- npm: ${siteConfig.links.npm}`,
    `- RSS Feed: ${baseUrl}/blog/feed.xml`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
