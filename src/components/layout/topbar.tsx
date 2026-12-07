"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Menu, Search } from "lucide-react";
import { getToolByRoute } from "@/lib/tools/registry";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

interface TopbarProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
}

export function Topbar({ onOpenMenu, onOpenSearch }: TopbarProps) {
  const pathname = usePathname();
  const activeTool = getToolByRoute(pathname);

  const pageLabel = activeTool
    ? activeTool.name
    : pathname === "/tools"
      ? "All Tools"
      : pathname === "/about"
        ? "About DevDock"
        : pathname === "/contribute"
          ? "Contribute"
          : "Developer Workbench";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-foreground lg:hidden"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-brand-foreground">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-sm">DevDock</span>
        </Link>

        <span
          aria-hidden="true"
          className="hidden text-xs text-muted-foreground lg:inline"
        >
          DevDock
        </span>
        <span className="text-muted-foreground/50">/</span>
        <span className="truncate text-xs font-medium text-foreground">
          {pageLabel}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenSearch}
          aria-label="Open command search"
          className="gap-2 text-muted-foreground"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Search tools</span>
          <span className="hidden items-center gap-0.5 md:inline-flex">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </Button>

        <ThemeToggle />

        <a
          href="https://github.com/vanshvats07/devdock"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="DevDock GitHub repository"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
        </a>
      </div>
    </header>
  );
}
