export interface ToolPreferencesState {
  favorites: string[];
  recents: string[];
}

export const MAX_RECENT_TOOLS = 6;

export function sanitizeIdList(
  value: unknown,
  validIds?: ReadonlySet<string>,
): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of value) {
    if (typeof item !== "string" || !item) continue;
    if (validIds && !validIds.has(item)) continue;
    if (seen.has(item)) continue;
    seen.add(item);
    result.push(item);
  }

  return result;
}

export function toggleFavoriteId(
  favorites: readonly string[],
  toolId: string,
): string[] {
  if (favorites.includes(toolId)) {
    return favorites.filter((id) => id !== toolId);
  }
  return [...favorites, toolId];
}

export function recordRecentToolId(
  recents: readonly string[],
  toolId: string,
  limit: number = MAX_RECENT_TOOLS,
): string[] {
  const filtered = recents.filter((id) => id !== toolId);
  return [toolId, ...filtered].slice(0, Math.max(1, limit));
}

export function parseStoredPreferences(
  raw: string | null,
  validIds?: ReadonlySet<string>,
): ToolPreferencesState {
  if (!raw) return { favorites: [], recents: [] };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return { favorites: [], recents: [] };
    }
    const obj = parsed as Record<string, unknown>;
    return {
      favorites: sanitizeIdList(obj.favorites, validIds),
      recents: sanitizeIdList(obj.recents, validIds).slice(0, MAX_RECENT_TOOLS),
    };
  } catch {
    return { favorites: [], recents: [] };
  }
}
