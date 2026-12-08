import {
  Brain,
  Code2,
  Workflow,
  Globe2,
  Database,
  Compass,
  LayoutTemplate,
  Server,
  Cloud,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/content/services";
import type { TechCategoryIcon } from "@/content/technologies";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  brain: Brain,
  code: Code2,
  workflow: Workflow,
  globe: Globe2,
  database: Database,
  compass: Compass,
};

export const techIcons: Record<TechCategoryIcon, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
  sparkles: Sparkles,
};
