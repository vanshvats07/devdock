"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bold,
  Code,
  Download,
  FileText,
  Heading2,
  Italic,
  Link as LinkIcon,
  ListChecks,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  getMarkdownStats,
  insertMarkdownSnippet,
} from "@/lib/tools/markdown";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const SAMPLE_MARKDOWN = `# DevDock Release Notes

> Everything developers need, in one dock.

## Highlights

- **Client-side only** — zero telemetry or server uploads
- **GitHub Flavored Markdown** with tables and task lists
- Fast keyboard navigation via \`⌘K\`

### Checklist

- [x] JSON Formatter & Validator
- [x] Regex Tester with capture groups
- [ ] Share feedback on GitHub

\`\`\`ts
export function greet(tool: string): string {
  return \`Running \${tool} locally in DevDock\`;
}
\`\`\`

| Tool | Category | Engine |
| :--- | :--- | :--- |
| Hash Generator | Generators | Web Crypto |
| Color Converter | Converters | Pure TS |
`;

export function MarkdownPreviewTool() {
  const { toast } = useToast();
  const [markdown, setMarkdown] = React.useState(SAMPLE_MARKDOWN);
  const [view, setView] = React.useState<"split" | "edit" | "preview">("split");
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const stats = React.useMemo(() => getMarkdownStats(markdown), [markdown]);

  const applySnippet = (
    prefix: string,
    suffix = "",
    placeholder = "text",
  ) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? markdown.length;
    const end = el?.selectionEnd ?? markdown.length;

    const { nextValue, nextCursorStart, nextCursorEnd } = insertMarkdownSnippet(
      markdown,
      start,
      end,
      prefix,
      suffix,
      placeholder,
    );

    setMarkdown(nextValue);
    requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(nextCursorStart, nextCursorEnd);
    });
  };

  const handleDownload = () => {
    if (!markdown.trim()) return;
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "document.md";
    link.click();
    URL.revokeObjectURL(url);
    toast({ title: "Downloaded document.md", variant: "success" });
  };

  return (
    <ToolShell
      toolId="markdown-preview"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMarkdown(SAMPLE_MARKDOWN)}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMarkdown("")}
            disabled={!markdown}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
          <div className="flex flex-wrap items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Heading"
              title="Heading"
              onClick={() => applySnippet("## ", "", "Heading")}
            >
              <Heading2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Bold"
              title="Bold"
              onClick={() => applySnippet("**", "**", "bold text")}
            >
              <Bold className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Italic"
              title="Italic"
              onClick={() => applySnippet("*", "*", "italic text")}
            >
              <Italic className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Inline code"
              title="Inline code"
              onClick={() => applySnippet("`", "`", "code")}
            >
              <Code className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Link"
              title="Link"
              onClick={() => applySnippet("[", "](https://example.com)", "label")}
            >
              <LinkIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Task list"
              title="Task item"
              onClick={() => applySnippet("- [ ] ", "", "Task item")}
            >
              <ListChecks className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Tabs
              value={view}
              onValueChange={(v) =>
                setView(v === "edit" || v === "preview" ? v : "split")
              }
              className="w-auto"
            >
              <TabsList>
                <TabsTrigger value="split">Split</TabsTrigger>
                <TabsTrigger value="edit">Editor</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={!markdown.trim()}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export .md
            </Button>

            <CopyButton
              value={markdown}
              label="Copy"
              toastLabel="Markdown copied"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="secondary">{stats.words} words</Badge>
          <Badge variant="outline">{stats.lines} lines</Badge>
          <Badge variant="outline">{stats.characters} chars</Badge>
          {stats.readingTimeMinutes > 0 ? (
            <Badge variant="outline">
              ~{stats.readingTimeMinutes} min read
            </Badge>
          ) : null}
        </div>

        <div
          className={
            view === "split" ? "grid gap-4 lg:grid-cols-2" : "grid gap-4"
          }
        >
          {view !== "preview" ? (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Markdown Source</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  ref={textareaRef}
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  placeholder="Write GitHub Flavored Markdown..."
                  aria-label="Markdown editor"
                  className="min-h-[420px] font-mono text-xs leading-relaxed"
                />
              </CardContent>
            </Card>
          ) : null}

          {view !== "edit" ? (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent>
                {!markdown.trim() ? (
                  <EmptyState
                    icon={FileText}
                    title="Nothing to preview"
                    description="Start typing Markdown on the left or click Sample to load an example document."
                    className="min-h-[420px]"
                  />
                ) : (
                  <div className="devdock-prose min-h-[420px] rounded-lg border border-border bg-background/60 p-5">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {markdown}
                    </ReactMarkdown>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </ToolShell>
  );
}
