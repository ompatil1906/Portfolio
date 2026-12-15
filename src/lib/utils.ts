import { SITE_URL } from "@/config/site-url"

export { cn } from "cn"

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).href
}

// Om Patil portfolio
