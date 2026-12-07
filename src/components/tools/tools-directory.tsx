"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import {
  TOOL_CATEGORIES,
  TOOLS_REGISTRY,
  searchTools,
} from "@/lib/tools/registry";
import type { ToolCategory } from "@/lib/tools/types";
import { ToolCard } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function ToolsDirectory() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<ToolCategory | "All">("All");

  const filteredTools = React.useMemo(
    () => searchTools(query, category),
    [query, category],
  );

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
          category or search by name and keyword.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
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
          icon={Search}
          title="No matching tools"
          description={`Nothing matched "${query}" in ${category}. Try clearing your search or switching to All categories.`}
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("All");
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
