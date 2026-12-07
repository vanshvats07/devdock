"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolDefinition } from "@/lib/tools/types";
import { ToolIcon } from "@/components/shared/tool-icon";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface ToolCardProps {
  tool: ToolDefinition;
  action?: React.ReactNode;
}

export function ToolCard({ tool, action }: ToolCardProps) {
  return (
    <Card className="group relative flex flex-col justify-between transition-all duration-150 hover:border-ring/50 hover:shadow-sm">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={tool.route}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-brand transition-colors group-hover:bg-brand/10"
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </Link>

          <div className="flex items-center gap-1.5">
            {tool.badge ? (
              <Badge variant="brand" className="text-[10px]">
                {tool.badge}
              </Badge>
            ) : null}
            {action ?? <FavoriteButton toolId={tool.id} />}
          </div>
        </div>

        <Link href={tool.route} className="mt-4 block space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-foreground group-hover:text-brand transition-colors">
              {tool.name}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="flex items-center justify-between border-t border-border/70 px-5 py-2.5 text-[11px] text-muted-foreground">
        <span>{tool.category}</span>
        <span className="font-mono text-[10px] opacity-75">
          {tool.route}
        </span>
      </div>
    </Card>
  );
}
