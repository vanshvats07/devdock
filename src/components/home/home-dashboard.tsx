"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Cpu,
  Keyboard,
  Lock,
  Sparkles,
  Star,
} from "lucide-react";
import { TOOLS_REGISTRY, getToolById } from "@/lib/tools/registry";
import type { ToolDefinition } from "@/lib/tools/types";
import { useToolPreferences } from "@/hooks/use-tool-preferences";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolIcon } from "@/components/shared/tool-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";

export function HomeDashboard() {
  const { favorites, recents } = useToolPreferences();

  const favoriteTools = React.useMemo(
    () =>
      favorites
        .map((id) => getToolById(id))
        .filter((t): t is ToolDefinition => Boolean(t)),
    [favorites],
  );

  const recentTools = React.useMemo(
    () =>
      recents
        .slice(0, 4)
        .map((id) => getToolById(id))
        .filter((t): t is ToolDefinition => Boolean(t)),
    [recents],
  );

  return (
    <div className="mx-auto max-w-6xl space-y-10 animate-fade-in-up">
      <section className="bg-dev-grid relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand" className="gap-1">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Open Source · MIT
            </Badge>
            <Badge variant="outline">9 Local Developer Tools</Badge>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything developers need, in one dock.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            A fast, privacy-first developer workbench for formatting JSON,
            testing regular expressions, converting colors & timestamps,
            previewing Markdown, and generating Web Crypto hashes — without
            leaving your browser.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/tools"
              className={buttonVariants({ variant: "brand", size: "lg" })}
            >
              Open Tool Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contribute"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Add a Tool
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-label="Platform highlights"
        className="grid gap-4 sm:grid-cols-3"
      >
        <Card>
          <CardContent className="flex items-start gap-3 pt-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-brand">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold">Zero Server Uploads</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Tokens, JSON payloads, and hashes stay strictly inside your
                browser session.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-start gap-3 pt-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-brand">
              <Keyboard className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold">Keyboard First</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> or <Kbd>/</Kbd> from anywhere
                to search and jump between tools.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-start gap-3 pt-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-brand">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-semibold">Modular Registry</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Built around a central TypeScript tool registry so adding new
                utilities takes minutes.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {favoriteTools.length > 0 || recentTools.length > 0 ? (
        <section aria-label="Personal quick dock" className="grid gap-4 md:grid-cols-2">
          {favoriteTools.length > 0 ? (
            <Card>
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                      aria-hidden="true"
                    />
                    Pinned Favorites
                  </h2>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {favoriteTools.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {favoriteTools.map((tool) => (
                    <Link
                      key={tool.id}
                      href={tool.route}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-ring/50 hover:bg-accent"
                    >
                      <ToolIcon
                        name={tool.icon}
                        className="h-3.5 w-3.5 text-brand"
                      />
                      <span>{tool.shortName}</span>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : null}

          {recentTools.length > 0 ? (
            <Card>
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Recently Used
                  </h2>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {recentTools.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentTools.map((tool) => (
                    <Link
                      key={tool.id}
                      href={tool.route}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-ring/50 hover:bg-accent"
                    >
                      <ToolIcon
                        name={tool.icon}
                        className="h-3.5 w-3.5 text-brand"
                      />
                      <span>{tool.shortName}</span>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : null}
        </section>
      ) : null}

      <section aria-label="All developer tools" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Developer Tools
            </h2>
            <p className="text-xs text-muted-foreground">
              Launch any tool directly or star your daily drivers.
            </p>
          </div>
          <Link
            href="/tools"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            View directory
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS_REGISTRY.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
