"use client";

import * as React from "react";
import { CheckCircle2, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import {
  computeAllDigests,
  HASH_ALGORITHMS,
  type HashAlgorithm,
  type HashEncoding,
} from "@/lib/tools/hash-generator";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const SAMPLE_TEXT = "DevDock — Everything developers need, in one dock.";

export function HashGeneratorTool() {
  const [input, setInput] = React.useState(SAMPLE_TEXT);
  const [encoding, setEncoding] = React.useState<HashEncoding>("hex-lower");
  const [compareHash, setCompareHash] = React.useState("");
  const [digests, setDigests] = React.useState<
    Record<HashAlgorithm, string> | null
  >(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    if (!input) {
      return;
    }

    computeAllDigests(input, encoding)
      .then((res) => {
        if (!cancelled) {
          setDigests(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setDigests(null);
          setError(
            err instanceof Error ? err.message : "Failed to compute digests.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [input, encoding]);

  const activeDigests = input ? digests : null;
  const trimmedCompare = compareHash.trim();
  const matchedAlgorithm = React.useMemo(() => {
    if (!trimmedCompare || !activeDigests) return null;
    const normalized =
      encoding === "base64" ? trimmedCompare : trimmedCompare.toLowerCase();
    return (
      HASH_ALGORITHMS.find((alg) => {
        const candidate =
          encoding === "base64"
            ? activeDigests[alg]
            : activeDigests[alg].toLowerCase();
        return candidate === normalized;
      }) ?? null
    );
  }, [activeDigests, encoding, trimmedCompare]);

  return (
    <ToolShell
      toolId="hash-generator"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setInput(SAMPLE_TEXT)}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput("");
              setCompareHash("");
            }}
            disabled={!input && !compareHash}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
          <span className="text-xs font-medium text-muted-foreground">
            Output Encoding
          </span>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/50 p-0.5">
            {(
              [
                { value: "hex-lower", label: "hex (lowercase)" },
                { value: "hex-upper", label: "HEX (UPPERCASE)" },
                { value: "base64", label: "Base64" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setEncoding(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  encoding === opt.value
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <ErrorBanner title="Web Crypto error" message={error} />
        ) : null}

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle>Input Text</CardTitle>
            <span className="font-mono text-[11px] text-muted-foreground">
              {new TextEncoder().encode(input).length} bytes
            </span>
          </CardHeader>
          <CardContent>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text to compute SHA-256, SHA-384, and SHA-512 digests locally..."
              aria-label="Hash input text"
              spellCheck={false}
              className="min-h-[150px] font-mono text-xs leading-relaxed"
            />
          </CardContent>
        </Card>

        {!input ? (
          <EmptyState
            icon={ShieldCheck}
            title="Enter text to hash"
            description="Your input never leaves your browser. Digests are computed locally using the Web Crypto API."
          />
        ) : activeDigests ? (
          <div className="space-y-3">
            {HASH_ALGORITHMS.map((alg) => (
              <Card key={alg}>
                <CardContent className="flex flex-col justify-between gap-3 pt-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="brand" className="font-mono">
                        {alg}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {alg === "SHA-256"
                          ? "256-bit"
                          : alg === "SHA-384"
                            ? "384-bit"
                            : "512-bit"}
                      </span>
                    </div>
                    <p className="font-mono text-xs break-all text-foreground">
                      {activeDigests[alg]}
                    </p>
                  </div>
                  <CopyButton
                    value={activeDigests[alg]}
                    toastLabel={`${alg} digest copied`}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Verify Expected Checksum</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1 space-y-1">
              <Label htmlFor="compare-hash" className="sr-only">
                Expected digest
              </Label>
              <Input
                id="compare-hash"
                value={compareHash}
                onChange={(e) => setCompareHash(e.target.value)}
                placeholder="Paste an expected SHA-256, SHA-384, or SHA-512 hash to compare..."
                className="font-mono text-xs"
              />
            </div>
            {trimmedCompare && activeDigests ? (
              matchedAlgorithm ? (
                <Badge variant="success" className="shrink-0 gap-1 py-1">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Matches {matchedAlgorithm}
                </Badge>
              ) : (
                <Badge variant="destructive" className="shrink-0 py-1">
                  Does not match
                </Badge>
              )
            ) : null}
          </CardContent>
        </Card>
      </div>
    </ToolShell>
  );
}
