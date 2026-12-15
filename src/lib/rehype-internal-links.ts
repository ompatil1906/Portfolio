import { visit } from "unist-util-visit"

import type { UnistNode, UnistTree } from "@/types/unist"
import { isPortfolioHostname, SITE_URL } from "@/config/site-url"

export function rehypeInternalLinks() {
  return (tree: UnistTree) => {
    visit(tree, (node: UnistNode) => {
      if (node.type !== "element" || node.tagName !== "a") return

      const href = node.properties?.href
      if (typeof href !== "string" || !/^(?:https?:)?\/\//i.test(href)) return

      const url = URL.parse(href, SITE_URL)
      if (!url || !node.properties || url.pathname.startsWith("//")) return
      if (url.origin !== SITE_URL && !isPortfolioHostname(url.hostname)) return

      node.properties.href = `${url.pathname}${url.search}${url.hash}`
    })
  }
}
