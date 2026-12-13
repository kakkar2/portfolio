import { unstable_cache } from 'next/cache'

const ENDPOINT = 'https://api.github.com/graphql'
const WINDOW_DAYS = 30
const DAY_MS = 86_400_000

const QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }
`

export type ContributionDay = { date: string; count: number }

export type ContributionSummary = {
  days: ContributionDay[]
  total: number
}

export type Level = 0 | 1 | 2 | 3 | 4

export function toLevel(count: number, max: number): Level {
  if (count <= 0 || max <= 0) return 0
  return Math.min(4, Math.ceil((count / max) * 4)) as Level
}

type GraphqlCalendarResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: {
            contributionDays: { date: string; contributionCount: number }[]
          }[]
        }
      }
    } | null
  }
}

function toUtcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

async function fetchContributionsUncached(login: string): Promise<ContributionSummary | null> {
  const token = process.env.GITHUB_TOKEN
  if (!token || !login) return null

  const now = new Date()
  const endUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59)
  )
  const startUtc = new Date(endUtc.getTime() - (WINDOW_DAYS - 1) * DAY_MS)
  startUtc.setUTCHours(0, 0, 0, 0)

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
          from: startUtc.toISOString(),
          to: endUtc.toISOString(),
        },
      }),
    })

    if (!response.ok) return null

    const json = (await response.json()) as GraphqlCalendarResponse
    const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks
    if (!weeks) return null

    const byDate = new Map<string, number>()
    for (const week of weeks) {
      for (const day of week.contributionDays) {
        byDate.set(day.date, day.contributionCount)
      }
    }

    const days: ContributionDay[] = []
    for (let i = 0; i < WINDOW_DAYS; i++) {
      const dateKey = toUtcDateKey(new Date(startUtc.getTime() + i * DAY_MS))
      days.push({ date: dateKey, count: byDate.get(dateKey) ?? 0 })
    }

    return {
      days,
      total: days.reduce((sum, day) => sum + day.count, 0),
    }
  } catch {
    return null
  }
}

export async function getContributions(login: string): Promise<ContributionSummary | null> {
  const cachedFetch = unstable_cache(
    async () => fetchContributionsUncached(login),
    ['github-contributions', login],
    { revalidate: 3600 }
  )

  try {
    return await cachedFetch()
  } catch {
    return null
  }
}
