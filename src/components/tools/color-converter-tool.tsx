"use client";

import * as React from "react";
import {
  buildConvertedColor,
  hslToRgb,
  parseColorString,
  type HslColor,
  type RgbColor,
} from "@/lib/tools/color-converter";
import { ToolShell } from "@/components/tools/tool-shell";
import { CopyButton } from "@/components/shared/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorBanner } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const COLOR_PRESETS = [
  { name: "Linear Indigo", hex: "#5E6AD2" },
  { name: "Emerald", hex: "#10B981" },
  { name: "Sky", hex: "#0EA5E9" },
  { name: "Amber", hex: "#F59E0B" },
  { name: "Rose", hex: "#F43F5E" },
  { name: "Zinc 900", hex: "#18181B" },
] as const;

export function ColorConverterTool() {
  const [rgb, setRgb] = React.useState<RgbColor>({ r: 94, g: 106, b: 210 });
  const [rawInput, setRawInput] = React.useState("#5E6AD2");
  const [parseError, setParseError] = React.useState<string | null>(null);

  const color = React.useMemo(() => buildConvertedColor(rgb), [rgb]);

  const applyColorInput = (value: string) => {
    setRawInput(value);
    if (!value.trim()) {
      setParseError(null);
      return;
    }
    const parsed = parseColorString(value);
    if (!parsed) {
      setParseError(
        "Enter a valid HEX (#5E6AD2), RGB (rgb(94, 106, 210)), or HSL (hsl(234, 57%, 60%)) value.",
      );
      return;
    }
    setParseError(null);
    setRgb(parsed.rgb);
  };

  const updateChannel = (channel: keyof RgbColor, value: number) => {
    const nextRgb = { ...rgb, [channel]: value };
    const converted = buildConvertedColor(nextRgb);
    setRgb(converted.rgb);
    setRawInput(converted.hex);
    setParseError(null);
  };

  const updateHslChannel = (channel: keyof HslColor, value: number) => {
    const nextHsl = { ...color.hsl, [channel]: value };
    const converted = buildConvertedColor(hslToRgb(nextHsl));
    setRgb(converted.rgb);
    setRawInput(converted.hex);
    setParseError(null);
  };

  return (
    <ToolShell toolId="color-converter">
      <div className="space-y-4">
        <Card>
          <CardContent className="space-y-4 pt-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <Label htmlFor="color-picker">Picker</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="color-picker"
                    type="color"
                    value={color.hex}
                    onChange={(e) => applyColorInput(e.target.value)}
                    aria-label="Color picker"
                    className="h-9 w-14 cursor-pointer rounded-lg border border-input bg-background p-1"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-1.5">
                <Label htmlFor="color-universal-input">
                  Color Value (HEX, RGB, or HSL)
                </Label>
                <Input
                  id="color-universal-input"
                  value={rawInput}
                  onChange={(e) => applyColorInput(e.target.value)}
                  placeholder="#5E6AD2 or rgb(94, 106, 210) or hsl(234, 57%, 60%)"
                  className="font-mono text-xs"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {COLOR_PRESETS.map((preset) => (
                <Button
                  key={preset.hex}
                  variant="outline"
                  size="xs"
                  onClick={() => applyColorInput(preset.hex)}
                  className="gap-1.5"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.hex }}
                    aria-hidden="true"
                  />
                  {preset.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {parseError ? (
          <ErrorBanner title="Invalid color format" message={parseError} />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle>Live Swatch & Contrast</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="flex h-32 w-full flex-col justify-between rounded-xl border border-border p-4 shadow-inner transition-colors"
                style={{ backgroundColor: color.hex }}
              >
                <span className="inline-flex w-fit rounded bg-white/90 px-2 py-0.5 font-mono text-xs font-medium text-zinc-900">
                  {color.hex}
                </span>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-white drop-shadow-xs">
                    White text · {color.contrastOnWhite}:1
                  </span>
                  <span className="text-black">
                    Black text · {color.contrastOnBlack}:1
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <p className="text-[11px] text-muted-foreground">
                    On White (#FFF)
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono font-semibold">
                      {color.contrastOnWhite}:1
                    </span>
                    <Badge
                      variant={
                        color.contrastOnWhite >= 4.5 ? "success" : "warning"
                      }
                    >
                      {color.contrastOnWhite >= 7
                        ? "AAA"
                        : color.contrastOnWhite >= 4.5
                          ? "AA"
                          : "Low"}
                    </Badge>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <p className="text-[11px] text-muted-foreground">
                    On Black (#000)
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-mono font-semibold">
                      {color.contrastOnBlack}:1
                    </span>
                    <Badge
                      variant={
                        color.contrastOnBlack >= 4.5 ? "success" : "warning"
                      }
                    >
                      {color.contrastOnBlack >= 7
                        ? "AAA"
                        : color.contrastOnBlack >= 4.5
                          ? "AA"
                          : "Low"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle>Color Formats & Channel Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2">
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground uppercase">
                      HEX
                    </p>
                    <p className="font-mono text-xs font-semibold">{color.hex}</p>
                  </div>
                  <CopyButton
                    value={color.hex}
                    size="xs"
                    variant="ghost"
                    label="Copy"
                    toastLabel="HEX copied"
                  />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2">
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground uppercase">
                      RGB
                    </p>
                    <p className="font-mono text-xs font-semibold">
                      {color.rgbCss}
                    </p>
                  </div>
                  <CopyButton
                    value={color.rgbCss}
                    size="xs"
                    variant="ghost"
                    label="Copy"
                    toastLabel="RGB copied"
                  />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2">
                  <div>
                    <p className="text-[10px] font-medium text-muted-foreground uppercase">
                      HSL
                    </p>
                    <p className="font-mono text-xs font-semibold">
                      {color.hslCss}
                    </p>
                  </div>
                  <CopyButton
                    value={color.hslCss}
                    size="xs"
                    variant="ghost"
                    label="Copy"
                    toastLabel="HSL copied"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3 rounded-lg border border-border p-3.5">
                  <p className="text-xs font-semibold">RGB Channels</p>
                  {(["r", "g", "b"] as const).map((ch) => (
                    <div key={ch} className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="uppercase text-muted-foreground">
                          {ch}
                        </span>
                        <span>{color.rgb[ch]}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={255}
                        value={color.rgb[ch]}
                        aria-label={`RGB ${ch.toUpperCase()} channel`}
                        onChange={(e) =>
                          updateChannel(ch, Number(e.target.value))
                        }
                        className="w-full accent-brand cursor-pointer"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3 rounded-lg border border-border p-3.5">
                  <p className="text-xs font-semibold">HSL Channels</p>
                  {(
                    [
                      { key: "h", label: "Hue (°)", max: 360 },
                      { key: "s", label: "Saturation (%)", max: 100 },
                      { key: "l", label: "Lightness (%)", max: 100 },
                    ] as const
                  ).map(({ key, label, max }) => (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-muted-foreground">{label}</span>
                        <span>{color.hsl[key]}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={max}
                        value={color.hsl[key]}
                        aria-label={label}
                        onChange={(e) =>
                          updateHslChannel(key, Number(e.target.value))
                        }
                        className="w-full accent-brand cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolShell>
  );
}
