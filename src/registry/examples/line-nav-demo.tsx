"use client"

import { useState } from "react"

import { LineNav } from "@/registry/components/line-nav"

export default function LineNavDemo() {
  const [activeHref, setActiveHref] = useState("/components/elastic-slider")

  return (
    <LineNav
      className="w-60"
      items={ITEMS}
      activeHref={activeHref}
      scrollActiveIntoView={false}
      onItemClick={(item, event) => {
        event.preventDefault()
        setActiveHref(item.href)
      }}
    />
  )
}

const ITEMS = [
  { title: "Apple Hello Effect", href: "/components/apple-hello-effect" },
  { title: "Code Block Command", href: "/components/code-block-command" },
  { title: "Copy Button", href: "/components/copy-button" },
  { title: "Dot Grid Spotlight", href: "/components/dot-grid-spotlight" },
  { title: "Elastic Slider", href: "/components/elastic-slider" },
  { title: "Fluid Gradient Text", href: "/components/fluid-gradient-text" },
  { title: "Shimmering Text", href: "/components/shimmering-text" },
  { title: "Slide to Unlock", href: "/components/slide-to-unlock" },
  { title: "Theme Switcher", href: "/components/theme-switcher" },
  { title: "TOC Minimap", href: "/components/toc-minimap" },
]

// Om Patil portfolio
