"use client";

import * as React from "react";
import { Regex as RegexIcon, Sparkles, Trash2 } from "lucide-react";
import {
  buildHighlightedSegments,
  evaluateRegex,
  sanitizeFlags,
} from "@/lib/tools/regex-tester";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorBanner } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const FLAG_OPTIONS = [
  { flag: "g", label: "g · global" },
  { flag: "i", label: "i · ignore case" },
  { flag: "m", label: "m · multiline" },
  { flag: "s", label: "s · dotAll" },
  { flag: "u", label: "u · unicode" },
] as const;

const PRESETS = [
  {
    name: "SemVer",
    pattern: "v?(?<major>\\d+)\\.(?<minor>\\d+)\\.(?<patch>\\d+)",
    flags: "g",
    sample: "Released v1.4.2 after testing 1.4.1 and 2.0.0",
  },
  {
    name: "Email",
    pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    flags: "gi",
    sample: "Contact maintainers@devdock.dev or security@devdock.dev",
  },
  {
    name: "ISO Date",
    pattern: "(\\d{4})-(\\d{2})-(\\d{2})",
    flags: "g",
    sample: "Commits on 2026-12-07 and 2026-12-08.",
  },
] as const;

export function RegexTesterTool() {
  const [pattern, setPattern] = React.useState<string>(PRESETS[0].pattern);
  const [flags, setFlags] = React.useState<string>(PRESETS[0].flags);
  const [testText, setTestText] = React.useState<string>(PRESETS[0].sample);

  const evaluation = React.useMemo(
    () => evaluateRegex(pattern, flags, testText),
    [pattern, flags, testText],
  );

  const segments = React.useMemo(
    () =>
      evaluation.valid
        ? buildHighlightedSegments(testText, evaluation.matches)
        : [],
    [evaluation.matches, evaluation.valid, testText],
  );

  const toggleFlag = (flag: string) => {
    setFlags((prev) =>
      prev.includes(flag)
        ? sanitizeFlags(prev.replace(flag, ""))
        : sanitizeFlags(`${prev}${flag}`),
    );
  };

  return (
    <ToolShell
      toolId="regex-tester"
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPattern(PRESETS[0].pattern);
              setFlags(PRESETS[0].flags);
              setTestText(PRESETS[0].sample);
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setPattern("");
              setTestText("");
            }}
            disabled={!pattern && !testText}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Card>
          <CardContent className="space-y-3 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="regex-pattern">Regular Expression</Label>
              <div className="flex flex-wrap items-center gap-1.5">
                {PRESETS.map((preset) => (
                  <Button
                    key={preset.name}
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setPattern(preset.pattern);
                      setFlags(preset.flags);
                      setTestText(preset.sample);
                    }}
                  >
                    {preset.name}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex flex-1 items-center">
                <span className="pointer-events-none absolute left-3 font-mono text-sm text-muted-foreground">
                  /
                </span>
                <Input
                  id="regex-pattern"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder="Enter regex pattern..."
                  spellCheck={false}
                  className="pr-14 pl-6 font-mono text-xs"
                />
                <span className="pointer-events-none absolute right-3 font-mono text-xs text-brand">
                  /{flags}
                </span>
              </div>
              <CopyButton
                value={pattern ? `/${pattern}/${flags}` : ""}
                label="Copy regex"
                toastLabel="Regex pattern copied"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {FLAG_OPTIONS.map(({ flag, label }) => {
                const active = flags.includes(flag);
                return (
                  <Button
                    key={flag}
                    variant={active ? "brand" : "outline"}
                    size="xs"
                    onClick={() => toggleFlag(flag)}
                    aria-pressed={active}
                    className="font-mono"
                  >
                    {label}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {!evaluation.valid && evaluation.error ? (
          <ErrorBanner title="Invalid regular expression" message={evaluation.error} />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Test String</CardTitle>
              <span className="font-mono text-[11px] text-muted-foreground">
                {testText.length} chars
              </span>
            </CardHeader>
            <CardContent>
              <Textarea
                value={testText}
                onChange={(e) => setTestText(e.target.value)}
                placeholder="Paste text to test against your pattern..."
                aria-label="Regex test string"
                spellCheck={false}
                className="min-h-[240px] font-mono text-xs leading-relaxed"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle>Highlighted Matches</CardTitle>
              <Badge
                variant={evaluation.matches.length > 0 ? "success" : "secondary"}
              >
                {evaluation.matches.length}{" "}
                {evaluation.matches.length === 1 ? "match" : "matches"}
                {evaluation.truncated ? "+" : ""}
              </Badge>
            </CardHeader>
            <CardContent>
              {!testText ? (
                <EmptyState
                  icon={RegexIcon}
                  title="No test text entered"
                  description="Enter a pattern above and test text on the left to inspect live matches."
                  className="min-h-[240px]"
                />
              ) : (
                <div
                  aria-label="Highlighted match output"
                  className="min-h-[240px] rounded-lg border border-border bg-muted/30 p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words"
                >
                  {segments.map((seg, i) =>
                    seg.isMatch ? (
                      <mark
                        key={`${i}-${seg.matchOrder}`}
                        className="rounded bg-brand/20 px-0.5 text-foreground ring-1 ring-brand/40"
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                    ),
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle>Match & Capture Group Inspector</CardTitle>
            <CopyButton
              value={
                evaluation.matches.length > 0
                  ? JSON.stringify(evaluation.matches, null, 2)
                  : ""
              }
              label="Copy JSON"
              toastLabel="Matches copied as JSON"
            />
          </CardHeader>
          <CardContent>
            {evaluation.matches.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                {pattern
                  ? "No matches found for the current pattern and flags."
                  : "Enter a regular expression to inspect matches."}
              </p>
            ) : (
              <div className="divide-y divide-border rounded-lg border border-border">
                {evaluation.matches.map((item, idx) => (
                  <div
                    key={`${item.index}-${idx}`}
                    className="flex flex-col gap-1.5 px-3 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono">
                      <Badge variant="outline">#{idx + 1}</Badge>
                      <span className="rounded bg-brand/15 px-1.5 py-0.5 text-foreground">
                        {item.value || "(empty match)"}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        [{item.index}..{item.endIndex}]
                      </span>
                    </div>
                    {item.groups.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        {item.groups.map((grp, gIdx) => (
                          <Badge key={gIdx} variant="secondary">
                            ${gIdx + 1}: {grp || '""'}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ToolShell>
  );
}
