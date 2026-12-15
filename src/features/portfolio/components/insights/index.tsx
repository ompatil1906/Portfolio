"use client"

import { format } from "date-fns"

import { useHomepageData } from "@/features/portfolio/components/homepage-data-provider"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"

import { InsightsChart } from "./insights-chart"
import { InsightsMetrics } from "./insights-metrics"
import { getPlottedRange } from "./plotted-range"

const ID = "insights"

export function Insights() {
  const { insights: data } = useHomepageData()

  if (data === null) {
    return null
  }

  const range = getPlottedRange(data.series)

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Insights</a>
          {range && (
            <PanelTitleSup>
              ({format(range.start, "d MMM")} – {format(range.end, "d MMM")})
            </PanelTitleSup>
          )}
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <InsightsMetrics summary={data.summary} changes={data.changes} />

      <InsightsChart series={data.series} figureNumber={3} />
    </Panel>
  )
}

// Om Patil portfolio
