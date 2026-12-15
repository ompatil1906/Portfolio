import { expect, it, vi } from "vitest"

import { getCachedGithubData } from "@/registry/lib/get-github-data/get-cached-github-data"
import type { GitHubContribution } from "@/registry/lib/get-github-data/github-data"

import { getOpenSource } from "./open-source"

vi.mock("server-only", () => ({}))
vi.mock("@/registry/lib/get-github-data/get-cached-github-data", () => ({
  getCachedGithubData: vi.fn(),
}))

it("keeps merged and open contributions in the portfolio's display order", async () => {
  const states: GitHubContribution["state"][] = ["closed", "merged", "open"]
  const contributions = states.map((state, index) => ({
    id: index + 1,
    repo: "example/project",
    title: `Pull request ${index + 1}`,
    url: `https://github.com/example/project/pull/${index + 1}`,
    state,
    createdAt: "2026-12-01T12:00:00Z",
  }))
  vi.mocked(getCachedGithubData).mockResolvedValue({
    contributions,
    forks: [],
    owned: [],
  })

  const data = await getOpenSource()

  expect(getCachedGithubData).toHaveBeenCalledWith("ompatil1906", {
    publicOnly: true,
  })
  expect(data?.contributions).toEqual(contributions.slice(1))
})
