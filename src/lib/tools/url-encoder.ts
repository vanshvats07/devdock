export type UrlEncodingScope = "component" | "full-uri";

export interface UrlTransformResult {
  ok: boolean;
  output: string;
  error?: string;
}

export interface ParsedQueryParam {
  key: string;
  value: string;
}

export function encodeUrlValue(
  input: string,
  scope: UrlEncodingScope = "component",
): UrlTransformResult {
  if (!input) {
    return { ok: true, output: "" };
  }
  try {
    const output =
      scope === "component" ? encodeURIComponent(input) : encodeURI(input);
    return { ok: true, output };
  } catch (err) {
    return {
      ok: false,
      output: "",
      error: err instanceof Error ? err.message : "Failed to encode input.",
    };
  }
}

export function decodeUrlValue(
  input: string,
  scope: UrlEncodingScope = "component",
): UrlTransformResult {
  if (!input) {
    return { ok: true, output: "" };
  }
  try {
    const output =
      scope === "component" ? decodeURIComponent(input) : decodeURI(input);
    return { ok: true, output };
  } catch {
    return {
      ok: false,
      output: "",
      error: "Malformed percent-encoding sequence in URL input.",
    };
  }
}

export function extractQueryParams(input: string): ParsedQueryParam[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const parsed = new URL(trimmed);
      return Array.from(parsed.searchParams.entries()).map(([key, value]) => ({
        key,
        value,
      }));
    }

    const queryIndex = trimmed.indexOf("?");
    const queryString =
      queryIndex >= 0 ? trimmed.slice(queryIndex + 1) : trimmed;

    if (!queryString.includes("=")) return [];

    const params = new URLSearchParams(queryString);
    return Array.from(params.entries()).map(([key, value]) => ({
      key,
      value,
    }));
  } catch {
    return [];
  }
}
