"use client";

import * as React from "react";
import { ArrowLeftRight, Link2, Sparkles, Trash2 } from "lucide-react";
import {
  decodeUrlValue,
  encodeUrlValue,
  extractQueryParams,
  type UrlEncodingScope,
} from "@/lib/tools/url-encoder";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const SAMPLE_URL =
  "https://devdock.dev/tools?q=json & regex&theme=dark&utm_source=github";

export function UrlEncoderTool() {
  const [mode, setMode] = React.useState<"encode" | "decode">("encode");
  const [scope, setScope] = React.useState<UrlEncodingScope>("component");
  const [input, setInput] = React.useState(SAMPLE_URL);

  const result = React.useMemo(() => {
    return mode === "encode"
      ? encodeUrlValue(input, scope)
      : decodeUrlValue(input, scope);
  }, [input, mode, scope]);

  const queryParams = React.useMemo(
    () => extractQueryParams(mode === "decode" && result.ok ? result.output : input),
    [input, mode, result.ok, result.output],
  );

  const handleSwap = () => {
    if (!result.ok || !result.output) return;
    setInput(result.output);
    setMode((prev) => (prev === "encode" ? "decode" : "encode"));
  };

  return (
    <ToolShell
      toolId="url-encoder"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setMode("encode");
              setInput(SAMPLE_URL);
            }}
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
          <Tabs
            value={mode}
            onValueChange={(v) => setMode(v === "decode" ? "decode" : "encode")}
            className="w-auto"
          >
            <TabsList>
              <TabsTrigger value="encode">Encode URL</TabsTrigger>
              <TabsTrigger value="decode">Decode URL</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="URL encoding scope"
              className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5"
            >
              <button
                type="button"
                onClick={() => setScope("component")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  scope === "component"
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Component
              </button>
              <button
                type="button"
                onClick={() => setScope("full-uri")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  scope === "full-uri"
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Full URI
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleSwap}
              disabled={!result.ok || !result.output}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              Swap
            </Button>
          </div>
        </div>

        {!result.ok && result.error ? (
          <ErrorBanner title="URL decode error" message={result.error} />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Input</CardTitle>
              <Badge variant="outline" className="font-mono text-[10px]">
                {scope === "component"
                  ? mode === "encode"
                    ? "encodeURIComponent"
                    : "decodeURIComponent"
                  : mode === "encode"
                    ? "encodeURI"
                    : "decodeURI"}
              </Badge>
            </CardHeader>
            <CardContent>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste a URL, query string, or parameter value..."
                aria-label="URL input"
                spellCheck={false}
                className="min-h-[240px] font-mono text-xs leading-relaxed"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Output</CardTitle>
              <CopyButton value={result.output} toastLabel="URL output copied" />
            </CardHeader>
            <CardContent>
              {!input ? (
                <EmptyState
                  icon={Link2}
                  title="Enter a URL or parameter"
                  description="Paste any URL or query text on the left to encode, decode, and inspect query parameters."
                  className="min-h-[240px]"
                />
              ) : (
                <Textarea
                  readOnly
                  value={result.output}
                  aria-label="URL output"
                  className="min-h-[240px] bg-muted/30 font-mono text-xs leading-relaxed"
                />
              )}
            </CardContent>
          </Card>
        </div>

        {queryParams.length > 0 ? (
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Detected Query Parameters</CardTitle>
              <Badge variant="secondary">{queryParams.length} params</Badge>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border rounded-lg border border-border">
                {queryParams.map((param, idx) => (
                  <div
                    key={`${param.key}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2 font-mono">
                      <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">
                        {param.key}
                      </span>
                      <span className="text-muted-foreground">=</span>
                      <span className="truncate text-foreground/90">
                        {param.value || '""'}
                      </span>
                    </div>
                    <CopyButton
                      value={param.value}
                      size="xs"
                      variant="ghost"
                      label="Copy"
                      toastLabel={`Copied "${param.key}" value`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </ToolShell>
  );
}
