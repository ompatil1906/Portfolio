"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, ChevronUp, Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LinkedInIcon, XIcon } from "@/components/icons"
import { LogosCarousel } from "@/components/logos-carousel"
import {
  Testimonial,
  TestimonialAuthor,
  TestimonialAuthorName,
  TestimonialAuthorTagline,
  TestimonialAvatar,
  TestimonialAvatarImg,
  TestimonialAvatarRing,
  TestimonialQuote,
} from "@/registry/components/testimonial"
import { TestimonialSpotlight } from "@/registry/components/testimonial-spotlight"
import { Twemoji } from "@/registry/components/twemoji"
import { SAMPLE_LOGOS } from "@/features/sponsor/data"

import { TESTIMONIALS } from "../data/testimonials"
import type { Testimonial as TestimonialEntry } from "../types/testimonials"
import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { Panel } from "./panel"

const ID = "trusted-by"
const FEATURED_TESTIMONIALS = TESTIMONIALS.filter((item) => item.isFeatured)
const MOVING_TESTIMONIALS = TESTIMONIALS.filter((item) => !item.isFeatured)
const TOP_ROW = MOVING_TESTIMONIALS.filter((_, index) => index % 2 === 0)
const BOTTOM_ROW = MOVING_TESTIMONIALS.filter((_, index) => index % 2 === 1)

export function TrustedBy() {
  const [isPaused, setIsPaused] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const commentsId = useId()

  return (
    <Panel id={ID} className="screen-line-bottom-none">
      <HandwrittenNote
        className="top-6 right-full mr-3 hidden w-20 flex-col items-end lg:flex"
        aria-hidden
      >
        <span className="-rotate-6">big thanks</span>
        <HandwrittenArrow className="size-7 -scale-x-100 -rotate-6" />
      </HandwrittenNote>

      {/* Header: Special thanks to the technologies powering this */}
      <div className="screen-line-bottom flex items-center justify-center gap-1.5 py-3 text-center text-xs font-medium tracking-wide text-muted-foreground @2xl:text-sm">
        <span>Special thanks to the technologies powering this</span>
      </div>

      {/* Logos carousel */}
      <div className="screen-line-bottom relative overflow-hidden px-4 py-2">
        <LogosCarousel className="w-full py-4 text-foreground max-sm:[--column-count:3] sm:[--column-count:4]">
          {SAMPLE_LOGOS.map((sponsor) => (
            <a
              key={sponsor.name}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center transition-opacity hover:opacity-75 focus-visible:outline-none"
              title={sponsor.name}
            >
              <sponsor.logo
                className="h-auto w-full scale-105"
                aria-label={sponsor.name}
              />
            </a>
          ))}
        </LogosCarousel>
      </div>

      {/* Header: Trusted by people on X & LinkedIn */}
      <div className="screen-line-bottom flex items-center justify-center gap-1.5 py-3 text-center text-xs font-medium tracking-wide text-muted-foreground @2xl:text-sm">
        <span>Trusted by people on</span>
        <XIcon className="inline size-3.5 text-foreground" />
        <span className="text-muted-foreground/60">&</span>
        <LinkedInIcon className="inline size-3.5 text-foreground" />
      </div>

      <div className="grid gap-3 px-4 pt-4 pb-3 sm:grid-cols-2">
        {FEATURED_TESTIMONIALS.map((item) => (
          <TestimonialCard key={item.authorName} item={item} />
        ))}
      </div>

      <div id={commentsId}>
        {showAll ? (
          <div className="grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOVING_TESTIMONIALS.map((item) => (
              <TestimonialCard key={item.authorName} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex min-w-0 flex-col gap-3">
            <TestimonialRow
              items={TOP_ROW}
              direction="right"
              isPaused={isPaused}
            />
            <TestimonialRow
              items={BOTTOM_ROW}
              direction="left"
              isPaused={isPaused}
            />
          </div>
        )}
      </div>

      <div className="flex justify-center gap-2 py-4">
        {!showAll && (
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label={isPaused ? "Resume testimonials" : "Pause testimonials"}
            onClick={() => setIsPaused((paused) => !paused)}
            className="motion-reduce:hidden"
          >
            {isPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
          </Button>
        )}
        <Button
          variant="secondary"
          size="sm"
          className="gap-2 pr-2.5 pl-3 shadow-[inset_0_0_1px] shadow-foreground/20"
          aria-controls={commentsId}
          aria-expanded={showAll}
          onClick={() => setShowAll((expanded) => !expanded)}
        >
          {showAll ? "Show fewer" : "All builders"}
          {showAll ? <ChevronUp aria-hidden /> : <ChevronDown aria-hidden />}
        </Button>
      </div>
    </Panel>
  )
}

function TestimonialRow({
  items,
  direction,
  isPaused,
}: {
  items: TestimonialEntry[]
  direction: "left" | "right"
  isPaused: boolean
}) {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const row = rowRef.current
    if (!row || isPaused) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const scrollDirection = direction === "left" ? 1 : -1
    let timer: number | undefined
    let isVisible = false
    let scrollEnd = 0

    function scrollRow() {
      if (
        row &&
        !row.matches(
          ":hover, :focus-within, :has(button[aria-expanded='true'])"
        )
      ) {
        const next = row.scrollLeft + scrollDirection
        row.scrollLeft = next < 0 ? scrollEnd : next > scrollEnd ? 0 : next
      }
    }

    function syncScrolling() {
      window.clearInterval(timer)
      if (isVisible && scrollEnd > 0 && !reducedMotion.matches) {
        timer = window.setInterval(scrollRow, 40)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      syncScrolling()
    })
    const resizeObserver = new ResizeObserver(() => {
      scrollEnd = row.scrollWidth - row.clientWidth
      syncScrolling()
    })
    observer.observe(row)
    resizeObserver.observe(row)
    reducedMotion.addEventListener("change", syncScrolling)
    return () => {
      observer.disconnect()
      resizeObserver.disconnect()
      window.clearInterval(timer)
      reducedMotion.removeEventListener("change", syncScrolling)
    }
  }, [direction, isPaused])

  return (
    <div
      ref={rowRef}
      data-testimonial-direction={direction}
      className="flex scrollbar-thin gap-3 overflow-x-auto overscroll-x-contain px-4"
    >
      {items.map((item) => (
        <TestimonialCard
          key={item.authorName}
          item={item}
          className="w-64 shrink-0 sm:w-72"
        />
      ))}
    </div>
  )
}

function TestimonialCard({
  item,
  className,
}: {
  item: TestimonialEntry
  className?: string
}) {
  return (
    <TestimonialSpotlight className={cn("min-w-0", className)}>
      <Testimonial>
        <TestimonialQuote className="min-h-12 font-sans text-sm">
          <ExpandableQuote quote={item.quote} author={item.authorName} />
        </TestimonialQuote>

        <TestimonialAuthor>
          <TestimonialAvatar>
            {item.authorAvatar ? (
              <TestimonialAvatarImg
                src={item.authorAvatar}
                alt=""
                className="object-cover"
              />
            ) : (
              <span
                aria-hidden
                className="grid size-full place-items-center rounded-full bg-muted text-xs font-medium text-muted-foreground"
              >
                {item.authorName
                  .split(" ")
                  .slice(-2)
                  .map((name) => name[0])
                  .join("")}
              </span>
            )}
            <TestimonialAvatarRing />
          </TestimonialAvatar>

          <TestimonialAuthorName>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm after:absolute after:inset-0 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {item.authorName}
            </a>
          </TestimonialAuthorName>
          <TestimonialAuthorTagline>
            {item.authorTagline}
          </TestimonialAuthorTagline>
        </TestimonialAuthor>
      </Testimonial>
    </TestimonialSpotlight>
  )
}

function getTruncatedText(text: string, maxLength: number) {
  if (text.length <= maxLength) return text
  const sliced = text.slice(0, maxLength)
  const lastSpace = sliced.lastIndexOf(" ")
  const trimmed = (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).trim()
  return trimmed.replace(/[,;:]+$/, "")
}

function ExpandableQuote({
  quote,
  author,
  maxLength = 85,
}: {
  quote: string
  author: string
  maxLength?: number
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const quoteId = useId()

  if (quote.length <= maxLength) {
    return <p>{renderQuoteText(quote)}</p>
  }

  const truncatedText = getTruncatedText(quote, maxLength)

  return (
    <p>
      <span id={quoteId}>
        {renderQuoteText(isExpanded ? quote : `${truncatedText}\u2026`)}
      </span>{" "}
      <button
        type="button"
        aria-controls={quoteId}
        aria-expanded={isExpanded}
        aria-label={`Read ${isExpanded ? "less" : "more"} from ${author}`}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="relative z-10 rounded-sm font-medium text-primary underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {isExpanded ? "Less" : "More"}
      </button>
    </p>
  )
}

function renderQuoteText(quote: string) {
  const parts = quote.split(/(@\w+)/g)
  return parts.map((part, i) =>
    part.startsWith("@") ? (
      <span key={i} className="font-medium text-primary">
        {part}
      </span>
    ) : (
      <Twemoji key={i} className="inline-block size-4 align-text-bottom">
        {part}
      </Twemoji>
    )
  )
}

// Om Patil portfolio
