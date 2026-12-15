import type { Doc } from "@/features/doc/types/document"

export const SOCIAL_PAGES = {
  blocks: {
    title: "Blocks",
    description:
      "Browse reusable React and Tailwind CSS blocks for landing pages and apps. Preview each block and install it with the shadcn CLI.",
  },
  bookmarks: {
    title: "Bookmarks",
    description:
      "Hand-picked articles, courses, books, and references worth your time.",
  },
  components: {
    title: "Components",
    description:
      "Explore Om Patil’s open-source React UI registry with live examples, source code, and shadcn installation guides.",
  },
  insights: {
    title: "Insights",
    description:
      "The code is public, and so are the numbers. Visitors, sessions, and views, compared with the previous period.",
  },
  showcase: {
    title: "Component Showcase",
    description:
      "Try interactive React component demos, including text effects, navigation, GitHub charts, and testimonials from the UI registry.",
  },
  sponsors: {
    title: "Sponsors",
    description:
      "Back the open-source work. Every sponsorship buys time to fix bugs, ship features, and keep the projects free for everyone.",
  },
  timeline: {
    title: "Timeline",
    description: "A life in milestones.",
  },
} as const

type SocialCardKind = "page" | "component" | "block-category" | "registry"

export function getSocialCardPath(kind: SocialCardKind, name: string) {
  return `/og/cards/${kind}/${encodeURIComponent(name)}`
}

export function getComponentSocialImage(doc: Doc) {
  const { image } = doc.metadata
  return image && !image.includes("chanhdai.com")
    ? image
    : getSocialCardPath("component", doc.slug)
}
