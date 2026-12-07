import type { CategoryMeta, ToolCategory, ToolDefinition } from "./types";

export const TOOL_CATEGORIES: readonly CategoryMeta[] = [
  {
    id: "Formatting",
    label: "Formatting",
    description: "Beautify, minify, validate, and preview structured text.",
  },
  {
    id: "Encoding",
    label: "Encoding",
    description: "Safely encode and decode data for transport and URLs.",
  },
  {
    id: "Generators",
    label: "Generators",
    description: "Create identifiers and cryptographic digests locally.",
  },
  {
    id: "Testing",
    label: "Testing",
    description: "Inspect patterns, matches, capture groups, and flags.",
  },
  {
    id: "Converters",
    label: "Converters",
    description: "Translate between color spaces and epoch timestamps.",
  },
] as const;

export const TOOLS_REGISTRY: readonly ToolDefinition[] = [
  {
    id: "json-formatter",
    name: "JSON Formatter",
    shortName: "JSON Formatter",
    description:
      "Format, minify, and validate JSON payloads with line-level syntax feedback.",
    route: "/tools/json-formatter",
    category: "Formatting",
    icon: "Braces",
    keywords: ["json", "format", "pretty", "minify", "validate", "lint", "parse"],
    badge: "Popular",
  },
  {
    id: "base64",
    name: "Base64 Encoder / Decoder",
    shortName: "Base64",
    description:
      "Encode UTF-8 text to Base64 or Base64URL and decode payloads reliably.",
    route: "/tools/base64",
    category: "Encoding",
    icon: "Binary",
    keywords: ["base64", "encode", "decode", "utf8", "base64url", "binary"],
  },
  {
    id: "url-encoder",
    name: "URL Encoder / Decoder",
    shortName: "URL Encoder",
    description:
      "Percent-encode or decode URLs, query parameters, and URI components.",
    route: "/tools/url-encoder",
    category: "Encoding",
    icon: "Link2",
    keywords: ["url", "uri", "percent", "encode", "decode", "query", "querystring"],
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    shortName: "UUID Generator",
    description:
      "Generate cryptographically random UUID v4 values singly or in bulk batches.",
    route: "/tools/uuid-generator",
    category: "Generators",
    icon: "Fingerprint",
    keywords: ["uuid", "guid", "v4", "random", "id", "bulk", "identifier"],
  },
  {
    id: "regex-tester",
    name: "Regex Tester",
    shortName: "Regex Tester",
    description:
      "Test regular expressions live with flags, match highlights, groups, and error diagnostics.",
    route: "/tools/regex-tester",
    category: "Testing",
    icon: "Regex",
    keywords: ["regex", "regexp", "pattern", "match", "groups", "flags", "test"],
    badge: "Live",
  },
  {
    id: "markdown-preview",
    name: "Markdown Editor",
    shortName: "Markdown",
    description:
      "Write GitHub Flavored Markdown with toolbar helpers and instant side-by-side preview.",
    route: "/tools/markdown-preview",
    category: "Formatting",
    icon: "FileText",
    keywords: ["markdown", "md", "gfm", "preview", "editor", "docs", "readme"],
  },
  {
    id: "color-converter",
    name: "Color Converter",
    shortName: "Color Converter",
    description:
      "Convert colors seamlessly across HEX, RGB, and HSL with live swatch and contrast info.",
    route: "/tools/color-converter",
    category: "Converters",
    icon: "Palette",
    keywords: ["color", "hex", "rgb", "hsl", "palette", "css", "contrast"],
  },
  {
    id: "timestamp-converter",
    name: "Timestamp Converter",
    shortName: "Timestamps",
    description:
      "Convert Unix seconds and milliseconds to ISO 8601, UTC, local time, and relative time.",
    route: "/tools/timestamp-converter",
    category: "Converters",
    icon: "Clock",
    keywords: ["timestamp", "unix", "epoch", "date", "iso", "utc", "milliseconds"],
  },
  {
    id: "hash-generator",
    name: "Hash Generator",
    shortName: "Hash Generator",
    description:
      "Compute SHA-256, SHA-384, and SHA-512 cryptographic digests using Web Crypto.",
    route: "/tools/hash-generator",
    category: "Generators",
    icon: "ShieldCheck",
    keywords: ["hash", "sha256", "sha-256", "sha384", "sha512", "digest", "crypto"],
    badge: "Web Crypto",
  },
] as const;

export function getToolById(id: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.id === id);
}

export function getToolByRoute(route: string): ToolDefinition | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.route === route);
}

export function getToolsByCategory(
  category: ToolCategory | "All",
): ToolDefinition[] {
  if (category === "All") {
    return [...TOOLS_REGISTRY];
  }
  return TOOLS_REGISTRY.filter((tool) => tool.category === category);
}

export function searchTools(
  query: string,
  category: ToolCategory | "All" = "All",
): ToolDefinition[] {
  const normalized = query.trim().toLowerCase();
  const scoped = getToolsByCategory(category);
  if (!normalized) {
    return scoped;
  }

  return scoped.filter((tool) => {
    const haystack = [
      tool.name,
      tool.shortName,
      tool.description,
      tool.category,
      ...tool.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
