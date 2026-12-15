import { notFound } from "next/navigation"

import { blockCategories } from "@/config/registry"
import { SOCIAL_PAGES } from "@/lib/social-images"
import { Index } from "@/registry/__index__"
import { getComponentDocs } from "@/features/doc/data/documents"

import { renderSocialImage } from "../../../render-social-image"

export const dynamic = "force-static"
export const dynamicParams = false

const cards = [
  ...Object.entries(SOCIAL_PAGES).map(([name, card]) => ({
    kind: "page",
    name,
    ...card,
  })),
  ...getComponentDocs().map(({ slug, metadata: { title, description } }) => ({
    kind: "component",
    name: slug,
    title,
    description,
  })),
  ...blockCategories.map(({ name, title, description }) => ({
    kind: "block-category",
    name,
    title,
    description,
  })),
  ...Object.values(Index)
    .filter(
      ({ type }) => type === "registry:block" || type === "registry:example"
    )
    .map(({ name, description }) => ({
      kind: "registry",
      name,
      title: name,
      description,
    })),
]

export function generateStaticParams() {
  return cards.map(({ kind, name }) => ({ kind, name }))
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/og/cards/[kind]/[name]">
) {
  const { kind, name } = await params
  const card = cards.find((card) => card.kind === kind && card.name === name)

  if (!card) {
    notFound()
  }

  return renderSocialImage(card.title, card.description ?? null)
}
