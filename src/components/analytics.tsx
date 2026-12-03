"use client"

// Side-effect import: constructing the OpenPanel client auto-initializes it and
// tracks screen views. Importing here guarantees it loads on every page.
import "@/lib/openpanel"
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"

export function Analytics() {
  return <VercelAnalytics />
}
