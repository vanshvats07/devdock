"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, Search, Star, X } from "lucide-react";
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  getToolById,
  searchTools,
} from "@/lib/tools/registry";
import type { ToolCategory, ToolDefinition } from "@/lib/tools/types";
import { useToolPreferences } from "@/hooks/use-tool-preferences";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/shared/tool-icon";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function ToolsDirectory() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<ToolCategory | "All">("All");
  const [favoritesOnly, setFavoritesOnly] = React.useState(false);

  const { favorites, recents, clearRecents } = useToolPreferences();

  const recentTools = React.useMemo(
    () =>
      recents
        .map((id) => getToolById(id))
        .filter((t): t is ToolDefinition => Boolean(t)),
    [recents],
  );

  const filteredTools = React.useMemo(() => {
    const scoped = searchTools(query, category);
    if (!favoritesOnly) return scoped;
    return scoped.filter((t) => favorites.includes(t.id));
  }, [query, category, favoritesOnly, favorites]);

  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { All: TOOLS_REGISTRY.length };
    for (const cat of TOOL_CATEGORIES) {
      counts[cat.id] = TOOLS_REGISTRY.filter(
        (t) => t.category === cat.id,
      ).length;
    }
    return counts;
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-in-up">
      <div className="space-y-2 border-b border-border pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Developer Tools Directory
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Browse all {TOOLS_REGISTRY.length} client-side utilities. Filter by
          category, pin favorites, or jump back into recent tools.
        </p>
      </div>

      {recentTools.length > 0 ? (
        <section aria-label="Recently used tools" className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Recently Used
            </h2>
            <Button variant="ghost" size="xs" onClick={clearRecents}>
              Clear history
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.route}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs transition-colors hover:border-ring/50 hover:bg-accent"
              >
                <ToolIcon name={tool.icon} className="h-3.5 w-3.5 text-brand" />
                <span>{tool.shortName}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools (e.g. json, sha, regex)..."
              aria-label="Filter tools"
              className="pr-9 pl-9"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <Button
            variant={favoritesOnly ? "brand" : "outline"}
            size="sm"
            onClick={() => setFavoritesOnly((prev) => !prev)}
            aria-pressed={favoritesOnly}
            className="w-fit gap-1.5"
          >
            <Star
              className={cn(
                "h-3.5 w-3.5",
                favoritesOnly && "fill-current",
              )}
              aria-hidden="true"
            />
            Favorites ({favorites.length})
          </Button>
        </div>

        <div
          role="tablist"
          aria-label="Tool categories"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(["All", ...TOOL_CATEGORIES.map((c) => c.id)] as const).map(
            (cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-brand/40 bg-brand/10 text-brand dark:bg-brand/15"
                      : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <span>{cat}</span>
                  <span className="font-mono text-[10px] opacity-75">
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            },
          )}
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <EmptyState
          icon={favoritesOnly ? Star : Search}
          title={favoritesOnly ? "No favorited tools yet" : "No matching tools"}
          description={
            favoritesOnly && favorites.length === 0
              ? "Click the star icon on any tool to pin it to your favorites."
              : `Nothing matched your current filters in ${category}.`
          }
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setFavoritesOnly(false);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
