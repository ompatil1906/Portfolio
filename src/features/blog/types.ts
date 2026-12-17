import type { Doc, DocMetadata } from "@/features/doc/types/document"

export type PostPreview = Pick<Doc, "slug"> & {
  metadata: Pick<
    DocMetadata,
    "title" | "description" | "image" | "createdAt" | "new" | "updated"
  >
}
