import {
  Globe,
  Code2,
  Users,
  Workflow,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Contact,
  Images,
  UserSquare2,
  FileCog,
  Download,
  AudioLines,
} from "lucide-react";

const ICON_MAP = {
  Globe,
  Code2,
  Users,
  Workflow,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Contact,
  Images,
  UserSquare2,
  FileCog,
  Download,
  AudioLines,
};

export type IconName = keyof typeof ICON_MAP;

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
