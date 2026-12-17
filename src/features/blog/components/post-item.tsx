import type { ImageProps } from "next/image"
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"

import type { PostPreview } from "../types"

type HeadingTypes = "h2" | "h3" | "h4"

export function PostItem({
  post,
  headingAs,
  imageLoading = "lazy",
}: {
  post: PostPreview
  headingAs?: HeadingTypes
  imageLoading?: ImageProps["loading"]
}) {
  const Heading = headingAs ?? "h2"

  return (
    <div className="group/post relative flex h-full flex-col gap-2 p-2 transition-[background-color] ease-out hover:bg-accent-muted">
      {post.metadata.image && (
        <div className="relative overflow-hidden rounded-(--image-radius) select-none [--image-radius:var(--radius-xl)]">
          <Image
            className="aspect-1200/630 w-full rounded-(--image-radius) object-cover transition-transform duration-300 ease-out group-hover/post:scale-[1.02]"
            src={post.metadata.image}
            alt={post.metadata.title}
            width={1200}
            height={630}
            loading={imageLoading}
            unoptimized
          />
          <div className="pointer-events-none absolute inset-0 rounded-(--image-radius) inset-ring-1 inset-ring-black/15 dark:inset-ring-white/15" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-1.5 p-2">
        <Heading className="text-lg/snug font-medium text-balance">
          <Link href={`/blog/${post.slug}`} prefetch={false}>
            <span className="absolute inset-0" aria-hidden />
            {post.metadata.title}
          </Link>

          {(post.metadata.new || post.metadata.updated) && (
            <span className="pointer-events-none ml-2 inline-block size-2 -translate-y-px rounded-full bg-info">
              <span className="sr-only">
                {post.metadata.new ? " (New)" : " (Updated)"}
              </span>
            </span>
          )}
        </Heading>

        {post.metadata.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {post.metadata.description}
          </p>
        )}

        <dl className="mt-auto pt-1">
          <dt className="sr-only">Published on</dt>
          <dd className="text-xs text-muted-foreground">
            <time dateTime={new Date(post.metadata.createdAt).toISOString()}>
              {format(new Date(post.metadata.createdAt), "d MMM yyyy")}
            </time>
          </dd>
        </dl>
      </div>
    </div>
  )
}
