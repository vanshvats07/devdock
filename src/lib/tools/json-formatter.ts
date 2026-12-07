export type JsonIndent = 2 | 4 | "\t";

export interface JsonAnalysis {
  valid: boolean;
  formatted: string;
  minified: string;
  error?: string;
  line?: number;
  column?: number;
  stats?: {
    rootType: string;
    sizeBytes: number;
    lines: number;
    keysOrItems: number;
  };
}

function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }
  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort((a, b) => a.localeCompare(b))) {
      sorted[key] = sortJsonKeys(record[key]);
    }
    return sorted;
  }
  return value;
}

function extractLocation(
  input: string,
  message: string,
): { line?: number; column?: number } {
  const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColMatch) {
    return {
      line: Number(lineColMatch[1]),
      column: Number(lineColMatch[2]),
    };
  }

  const posMatch = message.match(/position\s+(\d+)/i);
  if (posMatch) {
    const pos = Number(posMatch[1]);
    const slice = input.slice(0, pos);
    const lines = slice.split("\n");
    return {
      line: lines.length,
      column: (lines[lines.length - 1]?.length ?? 0) + 1,
    };
  }

  return {};
}

export function analyzeJson(
  input: string,
  options: { indent?: JsonIndent; sortKeys?: boolean } = {},
): JsonAnalysis {
  const { indent = 2, sortKeys = false } = options;

  if (!input.trim()) {
    return {
      valid: false,
      formatted: "",
      minified: "",
      error: "Input is empty.",
    };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    const normalized = sortKeys ? sortJsonKeys(parsed) : parsed;
    const formatted = JSON.stringify(normalized, null, indent);
    const minified = JSON.stringify(normalized);

    const rootType = Array.isArray(parsed)
      ? "array"
      : parsed === null
        ? "null"
        : typeof parsed;

    const keysOrItems = Array.isArray(parsed)
      ? parsed.length
      : parsed !== null && typeof parsed === "object"
        ? Object.keys(parsed as Record<string, unknown>).length
        : 1;

    return {
      valid: true,
      formatted,
      minified,
      stats: {
        rootType,
        sizeBytes: new TextEncoder().encode(input).length,
        lines: formatted.split("\n").length,
        keysOrItems,
      },
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to parse JSON.";
    const { line, column } = extractLocation(input, message);
    return {
      valid: false,
      formatted: "",
      minified: "",
      error: message,
      line,
      column,
    };
  }
}
