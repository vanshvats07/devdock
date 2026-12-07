"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Shield } from "lucide-react";
import { getToolById } from "@/lib/tools/registry";
import { Badge } from "@/components/ui/badge";
import { ToolIcon } from "@/components/shared/tool-icon";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { useToolPreferences } from "@/hooks/use-tool-preferences";

interface ToolShellProps {
  toolId: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function ToolShell({ toolId, actions, children }: ToolShellProps) {
  const tool = getToolById(toolId);
  const { recordVisit } = useToolPreferences();

  React.useEffect(() => {
    recordVisit(toolId);
  }, [recordVisit, toolId]);

  if (!tool) {
    return null;
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 animate-fade-in-up">
      <header className="flex flex-col gap-4 border-b border-border pb-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href="/tools"
            className="transition-colors hover:text-foreground"
          >
            Tools
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-foreground">{tool.name}</span>
        </nav>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card shadow-2xs">
              <ToolIcon
                name={tool.icon}
                className="h-5 w-5 text-brand"
              />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {tool.name}
                </h1>
                <Badge variant="outline">{tool.category}</Badge>
                <Badge variant="brand" className="gap-1">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  Client-side
                </Badge>
              </div>
              <p className="max-w-2xl text-sm text-muted-foreground">
                {tool.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FavoriteButton toolId={tool.id} showLabel />
            {actions}
          </div>
        </div>
      </header>

      <section aria-label={`${tool.name} workspace`} className="min-w-0">
        {children}
      </section>
    </div>
  );
}
