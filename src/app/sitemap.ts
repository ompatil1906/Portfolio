import type { MetadataRoute } from "next"
import { toISODateSafe } from "@/utils/string"

import { blockCategories } from "@/config/registry"
import { SITE_INFO } from "@/config/site"
import { getComponentSocialImage, getSocialCardPath } from "@/lib/social-images"
import { absoluteUrl } from "@/lib/utils"
import { getBlocks } from "@/features/blocks/data/blocks"
import { getBlogPosts, getComponentDocs } from "@/features/doc/data/documents"

export const revalidate = false
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified:
      toISODateSafe(post.metadata.updatedAt) ??
      toISODateSafe(post.metadata.createdAt) ??
      undefined,
    images: post.metadata.image
      ? [absoluteUrl(post.metadata.image)]
      : undefined,
  }))

  const components: MetadataRoute.Sitemap = getComponentDocs().map((post) => ({
    url: absoluteUrl(`/components/${post.slug}`),
    lastModified:
      toISODateSafe(post.metadata.updatedAt) ??
      toISODateSafe(post.metadata.createdAt) ??
      undefined,
    images: [new URL(getComponentSocialImage(post), SITE_INFO.url).href],
  }))

  const blocks: MetadataRoute.Sitemap = blockCategories.flatMap(({ name }) => {
    const categoryBlocks = getBlocks(name)
    if (categoryBlocks.length === 0) return []

    return [
      { url: absoluteUrl(`/blocks/${name}`) },
      ...categoryBlocks.map((block) => ({
        url: absoluteUrl(`/blocks/${name}/${block.name}`),
        images: [absoluteUrl(getSocialCardPath("registry", block.name))],
        lastModified:
          toISODateSafe(block.meta?.updatedAt) ??
          toISODateSafe(block.meta?.createdAt) ??
          undefined,
      })),
    ]
  })

  const staticPages = [
    "/blog",
    "/components",
    "/components/showcase",
    "/blocks",
    "/timeline",
    "/insights",
    "/bookmarks",
    "/sponsors",
    "/resume",
    "/game",
  ]

  return [
    {
      url: absoluteUrl("/"),
      images: [
        absoluteUrl("/og.png"),
        absoluteUrl("/screenshots/screenshot-desktop-dark.webp"),
      ],
    },
    ...staticPages.map((path) => ({ url: absoluteUrl(path) })),
    ...posts,
    ...components,
    ...blocks,
  ]
}
