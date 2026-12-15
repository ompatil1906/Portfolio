"use client"

import { createContext, useContext, useEffect, useState } from "react"

import type { HomepageData } from "@/features/portfolio/data/homepage"

const HomepageDataContext = createContext<HomepageData | null>(null)

export function HomepageDataProvider({
  initialData,
  children,
}: {
  initialData: HomepageData
  children: React.ReactNode
}) {
  const [data, setData] = useState(initialData)

  useEffect(() => {
    const controller = new AbortController()

    async function refresh() {
      try {
        const response = await fetch("/api/homepage-data", {
          signal: controller.signal,
        })
        if (!response.ok) return

        const fresh = (await response.json()) as HomepageData
        if (controller.signal.aborted) return

        setData((previous) => ({
          openSource: fresh.openSource ?? previous.openSource,
          contributions: fresh.contributions.length
            ? fresh.contributions
            : previous.contributions,
          insights: fresh.insights ?? previous.insights,
        }))
      } catch {
        // Keep the displayed snapshot if the refresh fails.
      }
    }

    void refresh()
    return () => controller.abort()
  }, [])

  return (
    <HomepageDataContext.Provider value={data}>
      {children}
    </HomepageDataContext.Provider>
  )
}

export function useHomepageData() {
  const data = useContext(HomepageDataContext)
  if (data === null) {
    throw new Error("Homepage panels require HomepageDataProvider.")
  }
  return data
}
