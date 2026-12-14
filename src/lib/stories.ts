import path from "node:path";
import { draftMode } from "next/headers";
import { createReader } from "@keystatic/core/reader";
import Markdoc from "@markdoc/markdoc";
import {
  BriefcaseBusiness,
  ClipboardList,
  HeartHandshake,
  House,
  Leaf,
  Radio,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import config from "../../keystatic.config";
import { committee as fallbackCommittee } from "@/data/committee";
import { communityGroups as fallbackCommunityGroups } from "@/data/community-groups";
import { resourceGroups as fallbackResourceGroups } from "@/data/resources";
import { roles as fallbackRoles } from "@/data/roles";
import type {
  CommitteeMember,
  CommunityGroup,
  ResourceGroup,
  Role,
  StoryFrontmatter,
  StoryMeta,
} from "@/types";

const reader = createReader(path.join(process.cwd()), config);

export const cleanExcerpt = (value: string) =>
  value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[Image Placeholder\]/g, "")
    .replace(/\[This slideshow requires JavaScript\.\]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[#*_`>~]/g, "")
    .replace(/\s+/g, " ")
    .trim();

type StoryEntryData = Awaited<
  ReturnType<typeof reader.collections.stories.read>
>;

export const resolveLink = (link: unknown, fallback = ""): string => {
  if (typeof link === "string") return link || fallback;
  if (!link || typeof link !== "object") return fallback;
  const { discriminant, value } = link as { discriminant?: string; value?: string | null };
  if (discriminant === "none") return "";
  if (discriminant === "story") return value ? `/stories/${value}` : fallback;
  return value || fallback;
};

const isStoryVisible = (entry: { showOnWebsite?: boolean | null }): boolean =>
  entry.showOnWebsite !== false;

const coverImageSrc = (
  coverImage: string | { discriminant: string; value: string | null } | null | undefined,
): string | undefined => {
  if (typeof coverImage === "string") return coverImage.length > 0 ? coverImage : undefined;
  const value = coverImage?.value;
  return typeof value === "string" && value.length > 0 ? value : undefined;
};

const toFrontmatter = (slug: string, entry: NonNullable<StoryEntryData>): StoryFrontmatter => {
  const coverImage = coverImageSrc(entry.coverImage);
  return {
    title: entry.title,
    date: entry.date ?? "",
    category: entry.category,
    excerpt: entry.excerpt ?? "",
    ...(coverImage ? { coverImage } : {}),
  };
};

const toStoryMeta = (slug: string, frontmatter: StoryFrontmatter): StoryMeta => ({
  slug,
  title: frontmatter.title,
  date: frontmatter.date,
  category: frontmatter.category,
  excerpt: cleanExcerpt(frontmatter.excerpt ?? ""),
  ...(frontmatter.coverImage ? { coverImage: frontmatter.coverImage } : {}),
});

export const getAllStorySlugs = async (): Promise<string[]> =>
  (await reader.collections.stories.all())
    .filter(({ entry }) => isStoryVisible(entry))
    .map(({ slug }) => slug);

export const getAllStories = async (): Promise<StoryMeta[]> => {
  const entries = await reader.collections.stories.all();
  return entries
    .filter(({ entry }) => isStoryVisible(entry))
    .map(({ slug, entry }) => toStoryMeta(slug, toFrontmatter(slug, entry)))
    .sort((a, b) => b.date.localeCompare(a.date));
};

export type NavLink = { label: string; href: string };

export type HomepageSettings = {
  heading: string;
  description: string;
  featuredStories: StoryMeta[];
};

export type NavigationSettings = {
  links: NavLink[];
  schemeLinks: NavLink[];
  footerLinks: NavLink[];
};

const DEFAULT_HOMEPAGE: Omit<HomepageSettings, "featuredStories"> = {
  heading: "Latest from our community",
  description:
    "A closer look at the people, places and opportunities that bring the scheme to life.",
};

const DEFAULT_NAVIGATION: NavigationSettings = {
  links: [
    { label: "About", href: "#about" },
    { label: "Stories", href: "#stories" },
    { label: "Communities", href: "#groups" },
    { label: "Roles", href: "#roles" },
    { label: "Resources", href: "#resources" },
  ],
  schemeLinks: [
    { label: "CE Scheme", href: "/stories/ce-scheme-dromcollogher-broadford-ce-scheme" },
    {
      label: "Human Resources",
      href: "/stories/dromcollogher-broadford-ce-scheme-human-resource-management",
    },
    { label: "Training", href: "/stories/training" },
    { label: "Meals on Wheels", href: "/stories/meals-on-wheels" },
    { label: "Day Care Centre", href: "/stories/day-care-centre" },
    { label: "Volunteers", href: "/stories/volunteers" },
    { label: "Nutrition in Seniors", href: "/stories/impotance-of-good-nutrition-in-seniors" },
  ],
  footerLinks: [],
};

export type SectionTone = "default" | "soft" | "accent";

export type ColourScheme = "classic" | "warm" | "sage" | "navy" | "dark";

export type HomeBlock =
  | { type: "richText"; heading: string; body: string; tone: SectionTone }
  | {
      type: "imageText";
      heading: string;
      body: string;
      image: string | null;
      imageAlt: string;
      reversed: boolean;
      tone: SectionTone;
    }
  | {
      type: "cardGrid";
      heading: string;
      cards: { title: string; description: string; href: string }[];
      tone: SectionTone;
    }
  | {
      type: "ctaBanner";
      heading: string;
      body: string;
      buttonLabel: string;
      buttonHref: string;
      tone: SectionTone;
    };

export type HomeContent = {
  seoTitle: string;
  seoDescription: string;
  heroBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroPrimaryCta: { label: string; href: string };
  heroSecondaryCta: { label: string; href: string };
  aboutEyebrow: string;
  aboutHeading: string;
  aboutHeadingHighlight: string;
  aboutLead: string;
  aboutBody: string;
  aboutLinkLabel: string;
  aboutLinkHref: string;
  contactHeading: string;
  contactHeadingHighlight: string;
  contactIntro: string;
  blocks: HomeBlock[];
};

export const DEFAULT_HOME: HomeContent = {
  seoTitle: "",
  seoDescription: "",
  heroBadge: "Community Employment · West Limerick & North Cork",
  heroTitle: "Good work",
  heroTitleHighlight: "Stronger communities",
  heroSubtitle:
    "Meaningful work and practical training, rooted in the places we call home. One scheme supporting Dromcollogher, Broadford and Ashford/Raheenagh.",
  heroPrimaryCta: { label: "Explore opportunities", href: "#contact" },
  heroSecondaryCta: { label: "Get to know us", href: "#about" },
  aboutEyebrow: "About the scheme",
  aboutHeading: "Rooted here.",
  aboutHeadingHighlight: "Growing together.",
  aboutLead:
    "The Dromcollogher, Broadford and Ashford/Raheenagh Community Employment schemes work together as one connected team.",
  aboutBody:
    "Our participants support the places that matter most, from care and meals to tidy towns, sport and local development. Along the way, they build skills, confidence and a pathway to their next opportunity.",
  aboutLinkLabel: "See the communities we support",
  aboutLinkHref: "#groups",
  contactHeading: "Let’s talk about",
  contactHeadingHighlight: "your next step.",
  contactIntro:
    "Thinking about joining the scheme, looking for a placement, or hoping to support the work? We’d be glad to hear from you.",
  blocks: [],
};

export const getHome = async (): Promise<HomeContent> => {
  const home = await reader.singletons.home.read();
  if (!home) return DEFAULT_HOME;
  return {
    seoTitle: home.seoTitle || DEFAULT_HOME.seoTitle,
    seoDescription: home.seoDescription || home.heroSubtitle || DEFAULT_HOME.heroSubtitle,
    heroBadge: home.heroBadge || DEFAULT_HOME.heroBadge,
    heroTitle: home.heroTitle || DEFAULT_HOME.heroTitle,
    heroTitleHighlight: home.heroTitleHighlight || DEFAULT_HOME.heroTitleHighlight,
    heroSubtitle: home.heroSubtitle || DEFAULT_HOME.heroSubtitle,
    heroPrimaryCta: {
      label: home.heroPrimaryCta.label || DEFAULT_HOME.heroPrimaryCta.label,
      href: resolveLink(home.heroPrimaryCta.href, DEFAULT_HOME.heroPrimaryCta.href),
    },
    heroSecondaryCta: {
      label: home.heroSecondaryCta.label || DEFAULT_HOME.heroSecondaryCta.label,
      href: resolveLink(home.heroSecondaryCta.href, DEFAULT_HOME.heroSecondaryCta.href),
    },
    aboutEyebrow: home.aboutEyebrow || DEFAULT_HOME.aboutEyebrow,
    aboutHeading: home.aboutHeading || DEFAULT_HOME.aboutHeading,
    aboutHeadingHighlight: home.aboutHeadingHighlight || DEFAULT_HOME.aboutHeadingHighlight,
    aboutLead: home.aboutLead || DEFAULT_HOME.aboutLead,
    aboutBody: home.aboutBody || DEFAULT_HOME.aboutBody,
    aboutLinkLabel: home.aboutLinkLabel || DEFAULT_HOME.aboutLinkLabel,
    aboutLinkHref: resolveLink(home.aboutLinkHref, DEFAULT_HOME.aboutLinkHref),
    contactHeading: home.contactHeading || DEFAULT_HOME.contactHeading,
    contactHeadingHighlight: home.contactHeadingHighlight || DEFAULT_HOME.contactHeadingHighlight,
    contactIntro: home.contactIntro || DEFAULT_HOME.contactIntro,
    blocks: home.blocks.map((block) => {
      const tone = (block.value.tone ?? "default") as SectionTone;
      if (block.discriminant === "cardGrid") {
        return {
          type: "cardGrid" as const,
          heading: block.value.heading,
          cards: block.value.cards.map((card) => ({
            title: card.title,
            description: card.description,
            href: resolveLink(card.href),
          })),
          tone,
        };
      }
      if (block.discriminant === "ctaBanner") {
        return {
          type: "ctaBanner" as const,
          heading: block.value.heading,
          body: block.value.body,
          buttonLabel: block.value.buttonLabel,
          buttonHref: resolveLink(block.value.buttonHref),
          tone,
        };
      }
      if (block.discriminant === "imageText") {
        return {
          type: "imageText" as const,
          heading: block.value.heading,
          body: block.value.body,
          image: block.value.image,
          imageAlt: block.value.imageAlt || block.value.heading,
          reversed: block.value.reversed,
          tone,
        };
      }
      return {
        type: "richText" as const,
        heading: block.value.heading,
        body: block.value.body,
        tone,
      };
    }) as HomeBlock[],
  };
};

export const getHomepageSettings = async (): Promise<HomepageSettings> => {
  const all = await getAllStories();
  const homepage = await reader.singletons.home.read();
  if (!homepage) return { ...DEFAULT_HOMEPAGE, featuredStories: all.slice(0, 6) };

  const bySlug = new Map(all.map((story) => [story.slug, story]));
  const featuredStories = homepage.featuredStories
    .map((slug) => bySlug.get(slug))
    .filter((story): story is StoryMeta => story !== undefined);

  return {
    heading: homepage.heading || DEFAULT_HOMEPAGE.heading,
    description: homepage.description || DEFAULT_HOMEPAGE.description,
    featuredStories: featuredStories.length > 0 ? featuredStories : all.slice(0, 6),
  };
};

export const getNavigationSettings = async (): Promise<NavigationSettings> => {
  const navigation = await reader.singletons.navigation.read();
  if (!navigation) return DEFAULT_NAVIGATION;
  const resolveLinks = (links: readonly { label: string; href: unknown }[]): NavLink[] =>
    links
      .map((link) => ({ label: link.label, href: resolveLink(link.href) }))
      .filter((link) => link.label && link.href);
  const links = resolveLinks(navigation.links);
  const schemeLinks = resolveLinks(navigation.schemeLinks);
  return {
    links: links.length > 0 ? links : DEFAULT_NAVIGATION.links,
    schemeLinks: schemeLinks.length > 0 ? schemeLinks : DEFAULT_NAVIGATION.schemeLinks,
    footerLinks: resolveLinks(navigation.footerLinks),
  };
};

export const getStoryBySlug = async (
  slug: string,
): Promise<{ frontmatter: StoryFrontmatter; content: string } | null> => {
  const entry = await reader.collections.stories.read(slug);
  if (!entry) return null;
  if (!isStoryVisible(entry)) {
    const draft = await draftMode().catch(() => ({ isEnabled: false }));
    if (!draft.isEnabled) return null;
  }
  const frontmatter = toFrontmatter(slug, entry);
  const content = Markdoc.format((await entry.content()).node as unknown as never).replace(
    /<(https?:\/\/[^>\s]+)>/g,
    "[$1]($1)",
  );
  if (!frontmatter.excerpt.trim()) {
    const fallback = cleanExcerpt(content);
    if (fallback) frontmatter.excerpt = fallback.slice(0, 200).trim();
  }
  return { frontmatter, content };
};

const resourceIcons = {
  clipboard: ClipboardList,
  briefcase: BriefcaseBusiness,
  sparkles: Sparkles,
} satisfies Record<string, LucideIcon>;

const groupIcons = {
  heartHandshake: HeartHandshake,
  sparkles: Sparkles,
  house: House,
  users: UsersRound,
} satisfies Record<string, LucideIcon>;

const roleIcons = {
  leaf: Leaf,
  heartHandshake: HeartHandshake,
  radio: Radio,
} satisfies Record<string, LucideIcon>;

export const getResources = async (): Promise<ResourceGroup[]> => {
  const entries = await reader.collections.resources.all();
  if (entries.length === 0) return fallbackResourceGroups;
  return entries.map(({ entry }) => ({
    title: entry.title,
    description: entry.description,
    icon: resourceIcons[entry.icon] ?? ClipboardList,
    links: entry.links
      .map((link) => ({
        label: link.label,
        href: resolveLink(link.href),
        ...(link.download ? { download: true } : {}),
      }))
      .filter((link) => link.label && link.href),
  }));
};

export const getCommittee = async (): Promise<CommitteeMember[]> => {
  const committee = await reader.singletons.committee.read();
  return committee && committee.members.length > 0
    ? committee.members.map((member) => ({ ...member }))
    : fallbackCommittee;
};

export const getCommunityGroups = async (): Promise<CommunityGroup[]> => {
  const data = await reader.singletons.communityGroups.read();
  if (!data || data.groups.length === 0) return fallbackCommunityGroups;
  return data.groups.map((group) => ({
    number: group.number,
    label: group.label,
    title: group.title,
    icon: groupIcons[group.icon] ?? HeartHandshake,
    tone: group.tone,
    items: [...group.items],
  }));
};

export const getRoles = async (): Promise<Role[]> => {
  const data = await reader.singletons.roles.read();
  if (!data || data.roles.length === 0) return fallbackRoles;
  return data.roles.map((role) => ({
    category: role.category,
    title: role.title,
    icon: roleIcons[role.icon] ?? Leaf,
  }));
};

const COLOUR_SCHEMES: readonly ColourScheme[] = ["classic", "warm", "sage", "navy", "dark"];

export const getColourScheme = async (): Promise<ColourScheme> => {
  const appearance = await reader.singletons.appearance.read();
  const scheme = appearance?.colourScheme;
  return scheme && (COLOUR_SCHEMES as readonly string[]).includes(scheme) ? scheme : "classic";
};
