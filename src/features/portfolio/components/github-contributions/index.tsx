"use client"

import { useHomepageData } from "@/features/portfolio/components/homepage-data-provider"

import { Panel } from "../panel"
import { GitHubContributionGraph } from "./graph"

export function GitHubContributions() {
  const { contributions } = useHomepageData()

  return (
    <Panel className="screen-line-top-border">
      <h2 className="sr-only">GitHub contributions</h2>

      <GitHubContributionGraph data={contributions} />
    </Panel>
  )
}

// Om Patil portfolio
