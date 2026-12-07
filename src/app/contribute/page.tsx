import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCode2, GitFork, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "How to fork DevDock, register a new developer tool, run Vitest tests, and submit a pull request.",
};

const STEPS = [
  {
    title: "1. Fork & Clone",
    icon: GitFork,
    body: "Fork vanshvats07/devdock on GitHub, clone your fork locally, and install dependencies with npm install.",
    code: "git clone https://github.com/<your-username>/devdock.git\ncd devdock\nnpm install",
  },
  {
    title: "2. Implement Pure Logic + Tests",
    icon: FileCode2,
    body: "Create src/lib/tools/<tool-id>.ts for pure, client-side transformations and src/lib/tools/<tool-id>.test.ts with Vitest unit tests.",
    code: "src/lib/tools/my-tool.ts\nsrc/lib/tools/my-tool.test.ts",
  },
  {
    title: "3. Register & Create Route",
    icon: CheckCircle2,
    body: "Add metadata to TOOLS_REGISTRY in src/lib/tools/registry.ts, create your UI component using ToolShell, and expose src/app/tools/<tool-id>/page.tsx.",
    code: "src/lib/tools/registry.ts\nsrc/components/tools/my-tool.tsx\nsrc/app/tools/my-tool/page.tsx",
  },
  {
    title: "4. Verify Quality Gates",
    icon: Terminal,
    body: "Run tests, strict TypeScript typechecking, ESLint, and production build before opening your pull request.",
    code: "npm test\nnpm run typecheck\nnpm run lint\nnpm run build",
  },
] as const;

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-fade-in-up">
      <header className="space-y-3 border-b border-border pb-6">
        <Badge variant="brand">Open Source Guide</Badge>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Contribute to DevDock
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Contributions of new developer tools, accessibility fixes, unit tests,
          and documentation improvements are warmly welcome under the MIT
          License.
        </p>
      </header>

      <div className="grid gap-4">
        {STEPS.map(({ title, icon: Icon, body, code }) => (
          <Card key={title}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {body}
              </p>
              <pre className="overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-xs text-foreground">
                <code>{code}</code>
              </pre>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href="https://github.com/vanshvats07/devdock"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "brand" })}
        >
          Open GitHub Repository
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link href="/tools" className={buttonVariants({ variant: "outline" })}>
          Explore existing tools
        </Link>
      </div>
    </div>
  );
}
