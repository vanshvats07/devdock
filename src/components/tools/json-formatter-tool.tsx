"use client";

import * as React from "react";
import {
  ArrowLeftRight,
  Braces,
  CheckCircle2,
  Minimize2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { analyzeJson, type JsonIndent } from "@/lib/tools/json-formatter";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const SAMPLE_JSON = JSON.stringify(
  {
    name: "DevDock",
    tagline: "Everything developers need, in one dock.",
    openSource: true,
    license: "MIT",
    features: ["JSON Formatter", "Regex Tester", "Web Crypto Hash"],
    meta: { version: "1.0.0", clientSideOnly: true },
  },
  null,
  2,
);

export function JsonFormatterTool() {
  const { toast } = useToast();
  const [input, setInput] = React.useState(SAMPLE_JSON);
  const [mode, setMode] = React.useState<"format" | "minify">("format");
  const [indent, setIndent] = React.useState<JsonIndent>(2);
  const [sortKeys, setSortKeys] = React.useState(false);

  const analysis = React.useMemo(
    () => analyzeJson(input, { indent, sortKeys }),
    [input, indent, sortKeys],
  );

  const output = analysis.valid
    ? mode === "format"
      ? analysis.formatted
      : analysis.minified
    : "";

  const handleFormat = () => {
    setMode("format");
    if (analysis.valid) {
      setInput(analysis.formatted);
      toast({ title: "JSON formatted", variant: "success" });
    }
  };

  const handleMinify = () => {
    setMode("minify");
    if (analysis.valid) {
      setInput(analysis.minified);
      toast({ title: "JSON minified", variant: "success" });
    }
  };

  return (
    <ToolShell
      toolId="json-formatter"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setInput(SAMPLE_JSON)}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setInput("")}
            disabled={!input}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={handleFormat} disabled={!analysis.valid}>
              <Braces className="h-3.5 w-3.5" aria-hidden="true" />
              Format
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleMinify}
              disabled={!analysis.valid}
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Minify
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortKeys((prev) => !prev)}
              aria-pressed={sortKeys}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              Sort keys: {sortKeys ? "On" : "Off"}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="json-indent"
              className="text-xs font-medium text-muted-foreground"
            >
              Indent
            </label>
            <select
              id="json-indent"
              value={indent === "\t" ? "tab" : String(indent)}
              onChange={(e) => {
                const v = e.target.value;
                setIndent(v === "tab" ? "\t" : v === "4" ? 4 : 2);
              }}
              className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tab">Tab</option>
            </select>

            {input.trim() ? (
              analysis.valid ? (
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Valid JSON
                </Badge>
              ) : (
                <Badge variant="destructive">Invalid JSON</Badge>
              )
            ) : null}
          </div>
        </div>

        {input.trim() && !analysis.valid && analysis.error ? (
          <ErrorBanner
            title={
              analysis.line
                ? `Syntax error at line ${analysis.line}, column ${analysis.column ?? 1}`
                : "JSON syntax error"
            }
            message={analysis.error}
          />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Input JSON</CardTitle>
              <span className="font-mono text-[11px] text-muted-foreground">
                {input.length} chars
              </span>
            </CardHeader>
            <CardContent>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Paste raw JSON here, e.g. {"hello": "world"}'
                aria-label="JSON input"
                spellCheck={false}
                className="min-h-[360px] font-mono text-xs leading-relaxed"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <div className="flex items-center gap-2">
                <CardTitle>
                  {mode === "format" ? "Formatted Output" : "Minified Output"}
                </CardTitle>
                {analysis.stats ? (
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {analysis.stats.rootType} · {analysis.stats.keysOrItems}{" "}
                    {analysis.stats.rootType === "array" ? "items" : "keys"} ·{" "}
                    {analysis.stats.sizeBytes} B
                  </Badge>
                ) : null}
              </div>
              <CopyButton value={output} toastLabel="JSON output copied" />
            </CardHeader>
            <CardContent>
              {!input.trim() ? (
                <EmptyState
                  icon={Braces}
                  title="Waiting for JSON input"
                  description="Paste any JSON object, array, or value on the left to validate, format, or minify it."
                  className="min-h-[360px]"
                />
              ) : (
                <Textarea
                  readOnly
                  value={output}
                  aria-label="Formatted JSON output"
                  placeholder="Fix syntax errors to view output..."
                  className="min-h-[360px] bg-muted/30 font-mono text-xs leading-relaxed"
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolShell>
  );
}
