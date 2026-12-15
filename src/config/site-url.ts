export const PRODUCTION_SITE_URL = "https://www.heyompatil.me"

export function isPortfolioHostname(hostname: string) {
  return hostname === "heyompatil.me" || hostname === "www.heyompatil.me"
}

const configuredUrl = new URL(
  process.env.NEXT_PUBLIC_APP_URL || PRODUCTION_SITE_URL
)

// Vercel redirects the apex domain to www. Keep legacy environment values
// aligned with that redirect while allowing other origins for local builds.
export const SITE_URL = isPortfolioHostname(configuredUrl.hostname)
  ? PRODUCTION_SITE_URL
  : configuredUrl.origin
