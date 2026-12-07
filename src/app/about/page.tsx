import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Keyboard, ShieldCheck, Layers } from "lucide-react";
import { TOOLS_REGISTRY } from "@/lib/tools/registry";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about DevDock's privacy-first architecture, tech stack, and keyboard shortcuts.",
};

const SHORTCUTS = [
  { keys: ["⌘", "K"], description: "Open or close the quick command palette" },
  { keys: ["/"], description: "Open quick search when not typing in an input" },
  { keys: ["↑", "↓"], description: "Navigate search results in the palette" },
  { keys: ["↵"], description: "Open the highlighted tool" },
  { keys: ["Esc"], description: "Dismiss dialogs and menus" },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-fade-in-up">
      <header className="space-y-3 border-b border-border pb-6">
        <Badge variant="brand">About DevDock</Badge>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Everything developers need, in one dock.
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          DevDock is an open-source, MIT-licensed developer workbench designed
          for speed, clarity, and privacy. Every utility runs locally in your
          browser with zero tracking, zero ads, and zero backend payloads.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-muted-foreground">
            All JSON formatting, encoding, regex evaluation, UUID generation,
            and SHA hashing happen in browser memory using native Web APIs such
            as <code className="font-mono text-foreground">crypto.subtle</code>{" "}
            and{" "}
            <code className="font-mono text-foreground">crypto.randomUUID</code>.
            Favorites and history are stored solely in your local{" "}
            <code className="font-mono text-foreground">localStorage</code>.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-brand" aria-hidden="true" />
              Modular Architecture
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-muted-foreground">
            Every tool is decoupled into a pure TypeScript logic module, unit
            test suite, React workspace component, and Next.js App Router page,
            wired through a central typed tool registry currently powering{" "}
            {TOOLS_REGISTRY.length} utilities.
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-brand" aria-hidden="true" />
            Technology Stack
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {[
            "Next.js App Router",
            "React 19",
            "TypeScript (Strict)",
            "Tailwind CSS v4",
            "shadcn/ui patterns",
            "Lucide Icons",
            "react-markdown + remark-gfm",
            "Vitest + Testing Library",
          ].map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Keyboard className="h-4 w-4 text-brand" aria-hidden="true" />
            Keyboard Shortcuts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border rounded-lg border border-border">
            {SHORTCUTS.map((item) => (
              <div
                key={item.description}
                className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-xs"
              >
                <span className="text-muted-foreground">
                  {item.description}
                </span>
                <span className="flex items-center gap-1">
                  {item.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Link href="/tools" className={buttonVariants({ variant: "default" })}>
          Browse all tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contribute"
          className={buttonVariants({ variant: "outline" })}
        >
          How to contribute
        </Link>
      </div>
    </div>
  );
}
