import { BriefcaseBusiness, ClipboardList, Sparkles } from "lucide-react";
import type { ResourceGroup } from "@/types";

export const resourceGroups: ResourceGroup[] = [
  {
    title: "Getting started",
    description: "Helpful information for your first days on the scheme.",
    icon: ClipboardList,
    links: [{ label: "Employee handbook", href: "/employee-handbook.txt", download: true }],
  },
  {
    title: "Everyday forms",
    description: "Timesheets, contracts and the forms that keep things moving.",
    icon: BriefcaseBusiness,
    links: [{ label: "Request a form", href: "mailto:tedbradley@drombroadces.com?subject=Participant%20form" }],
  },
  {
    title: "Training & support",
    description: "Build skills, confidence and a plan for your next step.",
    icon: Sparkles,
    links: [{ label: "Latest courses & training", href: "/training" }],
  },
];
