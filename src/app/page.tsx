import type { Metadata } from "next";
import { draftMode } from "next/headers";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import AboutSection from "@/components/home/AboutSection";
import CommitteeSection from "@/components/home/CommitteeSection";
import CommunityGroupsSection from "@/components/home/CommunityGroupsSection";
import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/HeroSection";
import HomeBlocks from "@/components/home/HomeBlocks";
import ResourcesSection from "@/components/home/ResourcesSection";
import RolesSection from "@/components/home/RolesSection";
import StoriesSection from "@/components/home/StoriesSection";
import {
  getCommittee,
  getCommunityGroups,
  getHome,
  getHomepageSettings,
  getNavigationSettings,
  getResources,
  getRoles,
} from "@/lib/stories";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome();
  return {
    ...(home.seoTitle ? { title: home.seoTitle } : {}),
    ...(home.seoDescription ? { description: home.seoDescription } : {}),
  };
}

export default async function Home() {
  const draft = await draftMode();
  const [home, homepage, navigation, resources, committee, communityGroups, roles] = await Promise.all([
    getHome(),
    getHomepageSettings(),
    getNavigationSettings(),
    getResources(),
    getCommittee(),
    getCommunityGroups(),
    getRoles(),
  ]);

  return (
    <>
      <SiteHeader links={navigation.links} schemeLinks={navigation.schemeLinks} />
      <main>
        <HeroSection badge={home.heroBadge} title={home.heroTitle} titleHighlight={home.heroTitleHighlight} subtitle={home.heroSubtitle} primaryCta={home.heroPrimaryCta} secondaryCta={home.heroSecondaryCta} />
        <AboutSection eyebrow={home.aboutEyebrow} heading={home.aboutHeading} headingHighlight={home.aboutHeadingHighlight} lead={home.aboutLead} body={home.aboutBody} linkLabel={home.aboutLinkLabel} linkHref={home.aboutLinkHref} />
        <CommitteeSection members={committee} />
        <StoriesSection
          heading={homepage.heading}
          description={homepage.description}
          stories={homepage.featuredStories}
        />
        <CommunityGroupsSection groups={communityGroups} />
        <RolesSection roles={roles} />
        <ResourcesSection groups={resources} />
        <HomeBlocks blocks={home.blocks} />
        <ContactSection heading={home.contactHeading} headingHighlight={home.contactHeadingHighlight} intro={home.contactIntro} />
      </main>
      {(draft.isEnabled || process.env.NODE_ENV === "development") && (
        <a href="/admin?to=/keystatic/singleton/home" className="fixed bottom-4 left-4 z-50 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg hover:opacity-90">Edit this page</a>
      )}
      <SiteFooter footerLinks={navigation.footerLinks} />
    </>
  );
}
