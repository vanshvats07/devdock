export interface RegexMatchItem {
  index: number;
  endIndex: number;
  value: string;
  groups: string[];
  namedGroups: Record<string, string>;
}

export interface RegexEvaluation {
  valid: boolean;
  error?: string;
  matches: RegexMatchItem[];
  truncated: boolean;
}

export interface TextSegment {
  text: string;
  isMatch: boolean;
  matchOrder?: number;
}

const MAX_MATCHES = 500;
const ALLOWED_FLAGS = new Set(["g", "i", "m", "s", "u"]);

export function sanitizeFlags(flags: string): string {
  const unique = new Set<string>();
  for (const ch of flags) {
    if (ALLOWED_FLAGS.has(ch)) {
      unique.add(ch);
    }
  }
  return ["g", "i", "m", "s", "u"].filter((f) => unique.has(f)).join("");
}

export function evaluateRegex(
  pattern: string,
  flags: string,
  testText: string,
): RegexEvaluation {
  if (!pattern) {
    return { valid: true, matches: [], truncated: false };
  }

  const safeFlags = sanitizeFlags(flags);

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, safeFlags);
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid regular expression.",
      matches: [],
      truncated: false,
    };
  }

  if (!testText) {
    return { valid: true, matches: [], truncated: false };
  }

  const matches: RegexMatchItem[] = [];
  let truncated = false;

  if (safeFlags.includes("g")) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(testText)) !== null) {
      const value = match[0] ?? "";
      matches.push({
        index: match.index,
        endIndex: match.index + value.length,
        value,
        groups: match.slice(1).map((g) => g ?? ""),
        namedGroups: match.groups ? { ...match.groups } : {},
      });

      if (matches.length >= MAX_MATCHES) {
        truncated = true;
        break;
      }

      if (value.length === 0) {
        if (regex.lastIndex >= testText.length) break;
        regex.lastIndex += 1;
      }
    }
  } else {
    const match = regex.exec(testText);
    if (match) {
      const value = match[0] ?? "";
      matches.push({
        index: match.index,
        endIndex: match.index + value.length,
        value,
        groups: match.slice(1).map((g) => g ?? ""),
        namedGroups: match.groups ? { ...match.groups } : {},
      });
    }
  }

  return { valid: true, matches, truncated };
}

export function buildHighlightedSegments(
  text: string,
  matches: RegexMatchItem[],
): TextSegment[] {
  if (!text || matches.length === 0) {
    return text ? [{ text, isMatch: false }] : [];
  }

  const segments: TextSegment[] = [];
  let cursor = 0;

  matches.forEach((m, order) => {
    if (m.index > cursor) {
      segments.push({ text: text.slice(cursor, m.index), isMatch: false });
    }
    if (m.endIndex > m.index && m.index >= cursor) {
      segments.push({
        text: text.slice(m.index, m.endIndex),
        isMatch: true,
        matchOrder: order,
      });
      cursor = m.endIndex;
    }
  });

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isMatch: false });
  }

  return segments;
}
