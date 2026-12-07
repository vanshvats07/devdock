"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Clock,
  Code2,
  GitPullRequest,
  Home,
  LayoutGrid,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  TOOL_CATEGORIES,
  getToolById,
  getToolsByCategory,
} from "@/lib/tools/registry";
import type { ToolDefinition } from "@/lib/tools/types";
import { useToolPreferences } from "@/hooks/use-tool-preferences";
import { ToolIcon } from "@/components/shared/tool-icon";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

const PRIMARY_LINKS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/tools", label: "All Tools", icon: LayoutGrid },
  { href: "/about", label: "About", icon: BookOpen },
  { href: "/contribute", label: "Contribute", icon: GitPullRequest },
] as const;

export function Sidebar({ open, onClose, onOpenSearch }: SidebarProps) {
  const pathname = usePathname();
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

  const content = (
    <div className="flex h-full flex-col bg-card/70 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-brand-foreground shadow-2xs">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">DevDock</span>
          <span className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
            OSS
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenSearch();
          }}
          className="flex h-9 w-full items-center justify-between rounded-lg border border-border bg-background px-3 text-xs text-muted-foreground shadow-2xs transition-colors hover:border-ring/50 hover:text-foreground cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick jump...</span>
          </span>
          <span className="flex items-center gap-0.5">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
      </div>

      <nav
        aria-label="Primary navigation"
        className="flex-1 space-y-5 overflow-y-auto px-3 pb-4"
      >
        <div className="space-y-0.5">
          {PRIMARY_LINKS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                <Icon
                  className={cn("h-3.5 w-3.5", active && "text-brand")}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {favoriteTools.length > 0 ? (
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 px-2.5 text-[11px] font-medium tracking-wider text-muted-foreground/80 uppercase">
              <Star className="h-3 w-3 text-amber-500" aria-hidden="true" />
              Favorites
            </p>
            <div className="space-y-0.5">
              {favoriteTools.map((tool) => {
                const active = pathname === tool.route;
                return (
                  <Link
                    key={`fav-${tool.id}`}
                    href={tool.route}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-brand/10 text-brand dark:bg-brand/15"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                    )}
                  >
                    <ToolIcon
                      name={tool.icon}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span className="truncate">{tool.shortName}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}

        {recentTools.length > 0 ? (
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 px-2.5 text-[11px] font-medium tracking-wider text-muted-foreground/80 uppercase">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Recent
            </p>
            <div className="space-y-0.5">
              {recentTools.map((tool) => {
                const active = pathname === tool.route;
                return (
                  <Link
                    key={`recent-${tool.id}`}
                    href={tool.route}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-brand/10 text-brand dark:bg-brand/15"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                    )}
                  >
                    <ToolIcon
                      name={tool.icon}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span className="truncate">{tool.shortName}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}

        {TOOL_CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.id);
          return (
            <div key={category.id} className="space-y-1">
              <p className="px-2.5 text-[11px] font-medium tracking-wider text-muted-foreground/80 uppercase">
                {category.label}
              </p>
              <div className="space-y-0.5">
                {tools.map((tool) => {
                  const active = pathname === tool.route;
                  return (
                    <Link
                      key={tool.id}
                      href={tool.route}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "bg-brand/10 text-brand dark:bg-brand/15"
                          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ToolIcon
                          name={tool.icon}
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span className="truncate">{tool.shortName}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-border p-3 text-[11px] text-muted-foreground">
        <p className="font-medium text-foreground">100% Client-Side</p>
        <p className="mt-0.5 leading-relaxed">
          All data stays in your browser. MIT Licensed.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-border lg:sticky lg:top-0 lg:block lg:h-screen">
        {content}
      </aside>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-border bg-card shadow-xl">
            {content}
          </aside>
        </div>
      ) : null}
    </>
  );
}
