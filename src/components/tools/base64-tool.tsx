"use client";

import * as React from "react";
import { ArrowLeftRight, Binary, Sparkles, Trash2 } from "lucide-react";
import { decodeBase64, encodeBase64 } from "@/lib/tools/base64";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const SAMPLE_TEXT =
  "DevDock: Everything developers need, in one dock. (UTF-8 ready ✓)";

export function Base64Tool() {
  const [mode, setMode] = React.useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = React.useState(false);
  const [input, setInput] = React.useState(SAMPLE_TEXT);

  const result = React.useMemo(() => {
    return mode === "encode"
      ? encodeBase64(input, { urlSafe })
      : decodeBase64(input);
  }, [input, mode, urlSafe]);

  const handleSwap = () => {
    if (!result.ok || !result.output) return;
    setInput(result.output);
    setMode((prev) => (prev === "encode" ? "decode" : "encode"));
  };

  return (
    <ToolShell
      toolId="base64"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setMode("encode");
              setInput(SAMPLE_TEXT);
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
              <TabsTrigger value="encode">Encode to Base64</TabsTrigger>
              <TabsTrigger value="decode">Decode Base64</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-wrap items-center gap-2">
            {mode === "encode" ? (
              <Button
                variant={urlSafe ? "brand" : "outline"}
                size="sm"
                onClick={() => setUrlSafe((prev) => !prev)}
                aria-pressed={urlSafe}
              >
                Base64URL: {urlSafe ? "On" : "Off"}
              </Button>
            ) : null}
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
          <ErrorBanner title="Base64 decode error" message={result.error} />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>
                {mode === "encode" ? "Plain Text (UTF-8)" : "Base64 Payload"}
              </CardTitle>
              <span className="font-mono text-[11px] text-muted-foreground">
                {input.length} chars
              </span>
            </CardHeader>
            <CardContent>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  mode === "encode"
                    ? "Enter plain text to Base64-encode..."
                    : "Paste standard Base64 or Base64URL string..."
                }
                aria-label="Base64 input"
                spellCheck={false}
                className="min-h-[280px] font-mono text-xs leading-relaxed"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>
                {mode === "encode" ? "Base64 Output" : "Decoded UTF-8 Text"}
              </CardTitle>
              <CopyButton
                value={result.output}
                toastLabel="Base64 result copied"
              />
            </CardHeader>
            <CardContent>
              {!input ? (
                <EmptyState
                  icon={Binary}
                  title="Nothing to transform yet"
                  description="Type or paste content on the left to encode or decode instantly."
                  className="min-h-[280px]"
                />
              ) : (
                <Textarea
                  readOnly
                  value={result.output}
                  aria-label="Base64 output"
                  className="min-h-[280px] bg-muted/30 font-mono text-xs leading-relaxed"
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolShell>
  );
}
