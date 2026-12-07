"use client";

import * as React from "react";
import { Clock, RefreshCw, Sparkles, Trash2 } from "lucide-react";
import {
  convertTimestamp,
  type TimestampUnit,
} from "@/lib/tools/timestamp-converter";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SAMPLE_TIMESTAMP = "1796601600";
const emptySubscribe = () => () => {};

function TimestampWorkspace() {
  const [input, setInput] = React.useState(SAMPLE_TIMESTAMP);
  const [unit, setUnit] = React.useState<TimestampUnit>("auto");
  const [nowMs, setNowMs] = React.useState(() => Date.now());

  React.useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const conversion = React.useMemo(
    () => convertTimestamp(input, unit, nowMs),
    [input, unit, nowMs],
  );

  const rows = conversion.ok
    ? [
        { label: "Unix Seconds", value: String(conversion.seconds ?? "") },
        {
          label: "Unix Milliseconds",
          value: String(conversion.milliseconds ?? ""),
        },
        { label: "ISO 8601 (UTC)", value: conversion.isoUtc ?? "" },
        { label: "RFC 2822 / UTC", value: conversion.utcString ?? "" },
        { label: "Local Time", value: conversion.localString ?? "" },
        { label: "Relative", value: conversion.relative ?? "" },
      ]
    : [];

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-col justify-between gap-3 pt-5 sm:flex-row sm:items-center">
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-muted-foreground">
              Current Unix Timestamp
            </p>
            <p className="font-mono text-lg font-semibold tracking-tight tabular-nums">
              {Math.floor(nowMs / 1000)}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                sec · {nowMs} ms
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setUnit("seconds");
                setInput(String(Math.floor(Date.now() / 1000)));
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Use Now (s)
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setUnit("milliseconds");
                setInput(String(Date.now()));
              }}
            >
              Use Now (ms)
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="timestamp-input">
              Timestamp (seconds / ms) or Date String
            </Label>
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/50 p-0.5">
              {(["auto", "seconds", "milliseconds"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setUnit(mode)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors cursor-pointer ${
                    unit === mode
                      ? "bg-card text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="timestamp-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. 1796601600 or 2026-12-07T00:00:00Z"
              className="font-mono text-xs"
            />
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUnit("auto");
                  setInput(SAMPLE_TIMESTAMP);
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
            </div>
          </div>
        </CardContent>
      </Card>

      {input.trim() && !conversion.ok && conversion.error ? (
        <ErrorBanner title="Invalid timestamp" message={conversion.error} />
      ) : null}

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle>Converted Formats</CardTitle>
          {conversion.detectedUnit ? (
            <Badge variant="outline">Detected: {conversion.detectedUnit}</Badge>
          ) : null}
        </CardHeader>
        <CardContent>
          {!input.trim() ? (
            <EmptyState
              icon={Clock}
              title="Enter a timestamp or date"
              description="Paste Unix seconds, Unix milliseconds, or an ISO 8601 date string above."
            />
          ) : conversion.ok ? (
            <div className="divide-y divide-border rounded-lg border border-border">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {row.label}
                    </p>
                    <p className="font-mono text-xs font-medium text-foreground break-all">
                      {row.value}
                    </p>
                  </div>
                  <CopyButton
                    value={row.value}
                    size="xs"
                    variant="ghost"
                    label="Copy"
                    toastLabel={`${row.label} copied`}
                  />
                </div>
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

export function TimestampConverterTool() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return (
    <ToolShell toolId="timestamp-converter">
      {mounted ? (
        <TimestampWorkspace />
      ) : (
        <div className="flex h-64 items-center justify-center rounded-xl border border-border bg-card text-xs text-muted-foreground">
          <Clock className="mr-2 h-4 w-4 text-brand" aria-hidden="true" />
          Loading clock & timestamp converter...
        </div>
      )}
    </ToolShell>
  );
}
