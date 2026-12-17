"use client"

import { useFilteredPosts } from "../hooks/use-filtered-posts"
import type { PostPreview } from "../types"
import { PostList } from "./post-list"

export function PostListWithSearch({ posts }: { posts: PostPreview[] }) {
  const filteredPosts = useFilteredPosts(posts)
  return <PostList posts={filteredPosts} />
}
