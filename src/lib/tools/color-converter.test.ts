import { describe, expect, it } from "vitest";
import {
  buildConvertedColor,
  hexToRgb,
  hslToRgb,
  parseColorString,
  rgbToHex,
  rgbToHsl,
} from "./color-converter";

describe("Color converter utilities", () => {
  it("converts between HEX, RGB, and HSL accurately", () => {
    expect(hexToRgb("#5E6AD2")).toEqual({ r: 94, g: 106, b: 210 });
    expect(hexToRgb("fff")).toEqual({ r: 255, g: 255, b: 255 });
    expect(rgbToHex({ r: 94, g: 106, b: 210 })).toBe("#5E6AD2");
    expect(rgbToHsl({ r: 94, g: 106, b: 210 })).toEqual({
      h: 234,
      s: 56,
      l: 60,
    });
    expect(hslToRgb({ h: 234, s: 56, l: 60 })).toEqual({
      r: 96,
      g: 107,
      b: 210,
    });
    expect(hslToRgb({ h: 240, s: 100, l: 50 })).toEqual({
      r: 0,
      g: 0,
      b: 255,
    });
  });

  it("parses HEX, rgb(), and hsl() strings", () => {
    expect(parseColorString("#10b981")?.hex).toBe("#10B981");
    expect(parseColorString("rgb(16, 185, 129)")?.hex).toBe("#10B981");
    expect(parseColorString("hsl(160, 84%, 39%)")?.hex).toBe("#10B77F");
    expect(parseColorString("not-a-color")).toBeNull();
  });

  it("computes WCAG contrast ratios on white and black", () => {
    const black = buildConvertedColor({ r: 0, g: 0, b: 0 });
    expect(black.contrastOnWhite).toBe(21);
    expect(black.contrastOnBlack).toBe(1);
  });
});
