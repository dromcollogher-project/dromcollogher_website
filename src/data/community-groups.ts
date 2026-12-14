import { HeartHandshake, House, Sparkles, UsersRound } from "lucide-react";
import type { CommunityGroup } from "@/types";

export const communityGroups: CommunityGroup[] = [
  {
    number: "01",
    label: "Care & support",
    title: "Looking after one another",
    icon: HeartHandshake,
    tone: "bg-secondary",
    items: ["Dromcollogher Daycare Centre", "Meals on Wheels"],
  },
  {
    number: "02",
    label: "Tidy towns & heritage",
    title: "Proud of our place",
    icon: Sparkles,
    tone: "bg-accent/45",
    items: ["Dromcollogher Tidy Towns", "Ashford Tidy Towns", "St. Ita’s Graveyard & Mass Rock"],
  },
  {
    number: "03",
    label: "Amenities & development",
    title: "Growing together",
    icon: House,
    tone: "bg-muted",
    items: ["Broadford Community Support", "“Ash” Community Centre", "Garrienderk Community Development"],
  },
  {
    number: "04",
    label: "Sport & retail",
    title: "Active local connections",
    icon: UsersRound,
    tone: "bg-secondary/70",
    items: ["Killeedy GAA", "Vision Ireland Shop, Charleville"],
  },
];
