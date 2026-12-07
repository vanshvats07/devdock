export type ToolCategory =
  | "Formatting"
  | "Encoding"
  | "Generators"
  | "Testing"
  | "Converters";

export type ToolIconName =
  | "Braces"
  | "Binary"
  | "Link2"
  | "Fingerprint"
  | "Regex"
  | "FileText"
  | "Palette"
  | "Clock"
  | "ShieldCheck";

export interface ToolDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  route: `/tools/${string}`;
  category: ToolCategory;
  icon: ToolIconName;
  keywords: readonly string[];
  badge?: string;
}

export interface CategoryMeta {
  id: ToolCategory;
  label: string;
  description: string;
}
