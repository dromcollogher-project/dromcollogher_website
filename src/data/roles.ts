import { HeartHandshake, Leaf, Radio } from "lucide-react";
import type { Role } from "@/types";

export const roles: Role[] = [
  { category: "Environment & care", title: "Environmental worker · Maintenance worker", icon: Leaf },
  { category: "Hospitality & support", title: "Caterer · Housekeeper · Carer", icon: HeartHandshake },
  { category: "Operations & services", title: "Payroll · Radio · Retail · Driver", icon: Radio },
];
