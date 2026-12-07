import {
  Binary,
  Braces,
  Clock,
  FileText,
  Fingerprint,
  Link2,
  Palette,
  Regex,
  ShieldCheck,
  type LucideProps,
} from "lucide-react";
import type { ToolIconName } from "@/lib/tools/types";

const ICON_MAP = {
  Braces,
  Binary,
  Link2,
  Fingerprint,
  Regex,
  FileText,
  Palette,
  Clock,
  ShieldCheck,
} as const;

interface ToolIconProps extends LucideProps {
  name: ToolIconName;
}

export function ToolIcon({ name, ...props }: ToolIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon aria-hidden="true" {...props} />;
}
