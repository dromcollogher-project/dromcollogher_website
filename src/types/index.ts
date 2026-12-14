import type { LucideIcon } from "lucide-react";

export type CommitteeMember = {
  initials: string;
  role: string;
  name: string;
};

export type CommunityGroup = {
  number: string;
  label: string;
  title: string;
  icon: LucideIcon;
  tone: string;
  items: string[];
};

export type Story = {
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  link: string;
  tone: string;
};

export type StoryCategory = "Policy" | "Community" | "Training" | (string & {});

export type StoryFrontmatter = {
  title: string;
  date: string;
  category: StoryCategory;
  excerpt: string;
  coverImage?: string;
  categories?: string[];
};

export type StoryEntry = StoryFrontmatter & {
  slug: string;
  body: string;
};

export type StoryMeta = StoryFrontmatter & {
  slug: string;
};

export type Role = {
  category: string;
  title: string;
  icon: LucideIcon;
};

export type ResourceLink = {
  label: string;
  href: string;
  download?: boolean;
};

export type ResourceGroup = {
  title: string;
  description: string;
  icon: LucideIcon;
  links: ResourceLink[];
};

export type Course = {
  name: string;
  location: string;
  time: string;
  weeks: string;
  price: string;
  start: string;
};
