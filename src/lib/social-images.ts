import type { Doc } from "@/features/doc/types/document"

export const SOCIAL_PAGES = {
  blog: {
    title: "Blog",
    description:
      "Practical playbooks on AI engineering, open source, and shipping software.",
  },
  blocks: {
    title: "React and Tailwind CSS blocks",
    description:
      "Browse reusable React and Tailwind CSS blocks for landing pages and apps. Preview each block and install it with the shadcn CLI.",
  },
  bookmarks: {
    title: "Design and development bookmarks",
    description:
      "Browse Om Patil’s bookmarks on React, interface design, web animation, and design engineering, including articles, courses, and reference guides.",
  },
  components: {
    title: "React UI component registry",
    description:
      "Explore Om Patil’s open-source React UI registry with live examples, source code, and shadcn installation guides.",
  },
  insights: {
    title: "Portfolio traffic insights",
    description:
      "The code is public, and so are the numbers. Visitors, sessions, and views, compared with the previous period.",
  },
  showcase: {
    title: "Interactive React component demos",
    description:
      "Try interactive React component demos, including text effects, navigation, GitHub charts, and testimonials from the UI registry.",
  },
  sponsors: {
    title: "Open-source sponsors",
    description:
      "Back the open-source work. Every sponsorship buys time to fix bugs, ship features, and keep the projects free for everyone.",
  },
  timeline: {
    title: "AI engineering and career timeline",
    description:
      "Follow Om Patil’s AI engineering career from his studies and internships to founding ViksitHub and winning the National Level AI Summit.",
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
