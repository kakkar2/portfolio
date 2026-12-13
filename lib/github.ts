import { cache } from 'react'

export const GITHUB_LOGIN = 'kakkar2'

const ENDPOINT = 'https://api.github.com/graphql'
const WINDOW_DAYS = 30
const DAY_MS = 86_400_000

const QUERY = `
  query Activity($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      repositories(
        first: 100
        isFork: false
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        totalCount
        nodes { name url pushedAt stargazerCount }
      }
      pullRequests(states: MERGED) { totalCount }
      recent: contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
      year: contributionsCollection {
        contributionCalendar { totalContributions }
      }
    }
  }
`

type GraphqlUser = {
  repositories: {
    totalCount: number
    nodes: { name: string; url: string; pushedAt: string; stargazerCount: number }[]
  }
  pullRequests: { totalCount: number }
  recent: {
    contributionCalendar: {
      weeks: { contributionDays: { date: string; contributionCount: number }[] }[]
    }
  }
  year: { contributionCalendar: { totalContributions: number } }
}

export type ContributionDay = { date: string; count: number }

export type GithubActivity = {
  days: ContributionDay[]
  monthTotal: number
  yearTotal: number
  mergedPulls: number
  stars: number
  publicRepos: number
  lastPush: { name: string; url: string; pushedAt: string } | null
}

export const getGithubActivity = cache(async (login: string): Promise<GithubActivity | null> => {
  const token = process.env.GITHUB_TOKEN
  if (!token) return null

  // Day-aligned bounds keep the request body stable so the data cache hits.
  const to = new Date()
  to.setUTCHours(23, 59, 59, 0)
  const from = new Date(to.getTime() - WINDOW_DAYS * DAY_MS)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          login,
          from: from.toISOString(),
          to: to.toISOString(),
        },
      }),
      next: { revalidate: 3600 },
    })
    if (!response.ok) return null

    const json = (await response.json()) as {
      data?: { user: GraphqlUser | null }
    }
    const user = json.data?.user
    if (!user) return null

    const days = user.recent.contributionCalendar.weeks
      .flatMap((week) => week.contributionDays)
      .map((day) => ({ date: day.date, count: day.contributionCount }))
      .slice(-WINDOW_DAYS)

    const [latest] = user.repositories.nodes

    return {
      days,
      monthTotal: days.reduce((sum, day) => sum + day.count, 0),
      yearTotal: user.year.contributionCalendar.totalContributions,
      mergedPulls: user.pullRequests.totalCount,
      stars: user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0),
      publicRepos: user.repositories.totalCount,
      lastPush: latest ? { name: latest.name, url: latest.url, pushedAt: latest.pushedAt } : null,
    }
  } catch {
    return null
  }
})
