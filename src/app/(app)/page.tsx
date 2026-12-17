import type { Metadata } from "next"
import type { ItemList, ProfilePage, WithContext } from "schema-dts"

import { CARBON_ADS } from "@/config/ads"
import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl, cn } from "@/lib/utils"
import { FloatingCarbonAds } from "@/components/floating-carbon-ads"
import { Blocks } from "@/features/portfolio/components/blocks"
import { Blog } from "@/features/portfolio/components/blog"
import { Components } from "@/features/portfolio/components/components"
import { Contact } from "@/features/portfolio/components/contact"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import { HeroIntro } from "@/features/portfolio/components/hero-intro"
import { HomepageDataProvider } from "@/features/portfolio/components/homepage-data-provider"
import { Insights } from "@/features/portfolio/components/insights"
import { OpenSource } from "@/features/portfolio/components/open-source"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { Recognition } from "@/features/portfolio/components/recognition"
import { Research } from "@/features/portfolio/components/research"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { Sponsors } from "@/features/portfolio/components/sponsors"
import { Support } from "@/features/portfolio/components/support"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { TrustedBy } from "@/features/portfolio/components/trusted-by"
import { getHomepageSnapshot } from "@/features/portfolio/data/homepage"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { USER } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default async function HomePage() {
  const initialData = await getHomepageSnapshot()

  return (
    <HomepageDataProvider initialData={initialData}>
      <JsonLdScript data={getProfilePageJsonLd()} />
      <JsonLdScript data={getProjectsJsonLd()} />
      {CARBON_ADS && <FloatingCarbonAds />}

      <div className="[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="mx-auto md:max-w-3xl">
          <ProfileHeader />
          <HeroIntro />
          <Separator />

          <SocialLinks />
          <Overview />
          <GitHubContributions />
          <Separator />

          <Hello />
          <Separator />

          <TrustedBy />
          <Separator />

          <Projects />
          <Separator />

          <OpenSource />
          <Separator />

          <Experiences />
          <Separator />

          <Education />
          <Separator />

          <TechStack />
          <Separator />

          <Research />
          <Separator />

          <Recognition />
          <Separator />

          <Contact />
          <Separator />

          <Support />
          <Separator />

          <Components />
          <Separator />

          <Blocks />
          <Separator />

          <Blog />
          <Separator />

          <Insights />
          <Separator />

          <Sponsors />
        </div>
      </div>
    </HomepageDataProvider>
  )
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}

function getProjectsJsonLd(): WithContext<ItemList> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured projects",
    itemListElement: PROJECTS.slice(0, 4).map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.title,
        url: project.link,
        keywords: project.skills.join(", "),
      },
    })),
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x",
        className
      )}
    >
      {/* <div
        className="absolute -top-1.25 -left-1.25 z-2 flex size-2.25 border bg-background"
        aria-hidden
      />
      <div
        className="absolute -top-1.25 -right-1.25 z-2 flex size-2.25 border bg-background"
        aria-hidden
      /> */}
    </div>
  )
}
