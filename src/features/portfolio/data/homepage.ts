import "server-only"

import { unstable_cache } from "next/cache"

import { getGitHubContributions } from "./github-contributions"
import { getInsights } from "./insights"
import { getOpenSource } from "./open-source"

const buildTimestamp = process.env.BUILD_TIMESTAMP ?? "development"

export async function getHomepageData() {
  const [openSource, contributions, insights] = await Promise.all([
    getOpenSource(),
    getGitHubContributions(),
    getInsights(),
  ])

  return {
    openSource: openSource && {
      contributions: openSource.contributions,
      forks: openSource.forks,
    },
    contributions,
    insights,
  }
}

export type HomepageData = Awaited<ReturnType<typeof getHomepageData>>

// The initial HTML stays static while the separate JSON route refreshes.
export const getHomepageSnapshot = unstable_cache(
  getHomepageData,
  ["homepage-snapshot", buildTimestamp],
  { revalidate: false }
)
