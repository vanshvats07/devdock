"use client";

import * as React from "react";
import { CheckCircle2, Fingerprint, RefreshCw } from "lucide-react";
import {
  formatUuid,
  generateUuidBatch,
  isValidUuidV4,
} from "@/lib/tools/uuid-generator";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const PRESET_COUNTS = [1, 5, 10, 25, 100] as const;
const emptySubscribe = () => () => {};

function UuidWorkspace() {
  const { toast } = useToast();
  const [count, setCount] = React.useState(5);
  const [uppercase, setUppercase] = React.useState(false);
  const [hyphens, setHyphens] = React.useState(true);
  const [braces, setBraces] = React.useState(false);
  const [quotes, setQuotes] = React.useState(false);
  const [asJson, setAsJson] = React.useState(false);
  const [rawUuids, setRawUuids] = React.useState<string[]>(() =>
    generateUuidBatch(5),
  );
  const [verifyInput, setVerifyInput] = React.useState("");

  const formattedList = React.useMemo(
    () =>
      rawUuids.map((id) => formatUuid(id, { uppercase, hyphens, braces, quotes })),
    [rawUuids, uppercase, hyphens, braces, quotes],
  );

  const outputText = React.useMemo(() => {
    if (asJson) {
      const plain = rawUuids.map((id) =>
        formatUuid(id, { uppercase, hyphens, braces }),
      );
      return JSON.stringify(plain, null, 2);
    }
    return formattedList.join("\n");
  }, [asJson, braces, formattedList, hyphens, rawUuids, uppercase]);

  const handleGenerate = (nextCount = count) => {
    const safe = Math.min(1000, Math.max(1, Math.floor(nextCount) || 1));
    setCount(safe);
    setRawUuids(generateUuidBatch(safe));
    toast({
      title: `Generated ${safe} UUID${safe === 1 ? "" : "s"}`,
      variant: "success",
    });
  };

  const verifyTrimmed = verifyInput.trim();
  const verifyValid = verifyTrimmed ? isValidUuidV4(verifyTrimmed) : null;

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-end justify-between gap-4 pt-5">
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="uuid-count">Quantity (1–1000)</Label>
              <Input
                id="uuid-count"
                type="number"
                min={1}
                max={1000}
                value={count}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCount(Number.isFinite(val) ? val : 1);
                }}
                className="w-28 font-mono"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_COUNTS.map((preset) => (
                <Button
                  key={preset}
                  variant={count === preset ? "brand" : "outline"}
                  size="sm"
                  onClick={() => handleGenerate(preset)}
                >
                  {preset}
                </Button>
              ))}
            </div>
          </div>

          <Button onClick={() => handleGenerate(count)}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Generate
          </Button>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3">
        <Button
          variant={uppercase ? "brand" : "outline"}
          size="xs"
          onClick={() => setUppercase((v) => !v)}
          aria-pressed={uppercase}
        >
          Uppercase
        </Button>
        <Button
          variant={hyphens ? "brand" : "outline"}
          size="xs"
          onClick={() => setHyphens((v) => !v)}
          aria-pressed={hyphens}
        >
          Hyphens
        </Button>
        <Button
          variant={braces ? "brand" : "outline"}
          size="xs"
          onClick={() => setBraces((v) => !v)}
          aria-pressed={braces}
        >
          Braces {"{}"}
        </Button>
        <Button
          variant={quotes ? "brand" : "outline"}
          size="xs"
          disabled={asJson}
          onClick={() => setQuotes((v) => !v)}
          aria-pressed={quotes}
        >
          Quotes &ldquo;&rdquo;
        </Button>
        <Button
          variant={asJson ? "brand" : "outline"}
          size="xs"
          onClick={() => setAsJson((v) => !v)}
          aria-pressed={asJson}
        >
          JSON Array
        </Button>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center gap-2">
            <CardTitle>Generated UUID v4 Output</CardTitle>
            <Badge variant="secondary">{rawUuids.length} generated</Badge>
          </div>
          <CopyButton
            value={outputText}
            label="Copy all"
            toastLabel={`Copied ${rawUuids.length} UUID${rawUuids.length === 1 ? "" : "s"}`}
          />
        </CardHeader>
        <CardContent>
          <Textarea
            readOnly
            value={outputText}
            aria-label="Generated UUIDs"
            className="min-h-[240px] bg-muted/30 font-mono text-xs leading-relaxed"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>UUID v4 Validator</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            value={verifyInput}
            onChange={(e) => setVerifyInput(e.target.value)}
            placeholder="Paste a UUID to validate RFC 4122 v4 format..."
            aria-label="UUID to validate"
            className="font-mono text-xs"
          />
          {verifyValid !== null ? (
            verifyValid ? (
              <Badge variant="success" className="shrink-0 gap-1 py-1">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Valid UUID v4
              </Badge>
            ) : (
              <Badge variant="destructive" className="shrink-0 py-1">
                Invalid UUID v4
              </Badge>
            )
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

export function UuidGeneratorTool() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return (
    <ToolShell toolId="uuid-generator">
      {mounted ? (
        <UuidWorkspace />
      ) : (
        <div className="flex h-64 items-center justify-center rounded-xl border border-border bg-card text-xs text-muted-foreground">
          <Fingerprint className="mr-2 h-4 w-4 text-brand" aria-hidden="true" />
          Initializing Web Crypto UUID generator...
        </div>
      )}
    </ToolShell>
  );
}
