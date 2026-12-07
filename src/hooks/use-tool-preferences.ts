"use client";

import * as React from "react";
import { TOOLS_REGISTRY } from "@/lib/tools/registry";
import {
  parseStoredPreferences,
  recordRecentToolId,
  toggleFavoriteId,
  type ToolPreferencesState,
} from "@/lib/tools/preferences";

const PREFS_STORAGE_KEY = "devdock-tool-preferences";
const VALID_TOOL_IDS = new Set(TOOLS_REGISTRY.map((t) => t.id));
const SERVER_SNAPSHOT: ToolPreferencesState = { favorites: [], recents: [] };

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSnapshot: ToolPreferencesState = SERVER_SNAPSHOT;

function emitPrefsChange() {
  cachedRaw = undefined;
  listeners.forEach((listener) => listener());
}

function getSnapshot(): ToolPreferencesState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
  } catch {
    return SERVER_SNAPSHOT;
  }
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = parseStoredPreferences(raw, VALID_TOOL_IDS);
  return cachedSnapshot;
}

function getServerSnapshot(): ToolPreferencesState {
  return SERVER_SNAPSHOT;
}

function subscribePrefs(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === PREFS_STORAGE_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writePreferences(next: ToolPreferencesState): void {
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  emitPrefsChange();
}

export function useToolPreferences() {
  const state = React.useSyncExternalStore(
    subscribePrefs,
    getSnapshot,
    getServerSnapshot,
  );

  const isFavorite = React.useCallback(
    (toolId: string) => state.favorites.includes(toolId),
    [state.favorites],
  );

  const toggleFavorite = React.useCallback((toolId: string): boolean => {
    const current = getSnapshot();
    const nextFavorites = toggleFavoriteId(current.favorites, toolId);
    writePreferences({ ...current, favorites: nextFavorites });
    return nextFavorites.includes(toolId);
  }, []);

  const recordVisit = React.useCallback((toolId: string): void => {
    if (!VALID_TOOL_IDS.has(toolId)) return;
    const current = getSnapshot();
    if (current.recents[0] === toolId) return;
    const nextRecents = recordRecentToolId(current.recents, toolId);
    writePreferences({ ...current, recents: nextRecents });
  }, []);

  const clearRecents = React.useCallback((): void => {
    const current = getSnapshot();
    writePreferences({ ...current, recents: [] });
  }, []);

  return {
    favorites: state.favorites,
    recents: state.recents,
    isFavorite,
    toggleFavorite,
    recordVisit,
    clearRecents,
  };
}
