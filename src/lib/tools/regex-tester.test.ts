import { describe, expect, it } from "vitest";
import {
  buildHighlightedSegments,
  evaluateRegex,
  sanitizeFlags,
} from "./regex-tester";

describe("Regex tester utilities", () => {
  it("evaluates global matches and capture groups", () => {
    const res = evaluateRegex(
      "(?<year>\\d{4})-(\\d{2})-(\\d{2})",
      "g",
      "Release: 2026-12-07 and next 2027-01-15",
    );
    expect(res.valid).toBe(true);
    expect(res.matches).toHaveLength(2);
    expect(res.matches[0]?.value).toBe("2026-12-07");
    expect(res.matches[0]?.groups).toEqual(["2026", "12", "07"]);
    expect(res.matches[0]?.namedGroups).toEqual({ year: "2026" });
  });

  it("handles zero-length matches without infinite loops", () => {
    const res = evaluateRegex("a*", "g", "aba");
    expect(res.valid).toBe(true);
    expect(res.matches.length).toBeGreaterThan(0);
    expect(res.truncated).toBe(false);
  });

  it("reports invalid regex syntax errors", () => {
    const res = evaluateRegex("([unclosed", "g", "hello");
    expect(res.valid).toBe(false);
    expect(res.error).toBeTruthy();
  });

  it("builds non-overlapping highlighted segments and sanitizes flags", () => {
    expect(sanitizeFlags("ggizmx")).toBe("gim");
    const evalRes = evaluateRegex("\\d+", "g", "a12b34c");
    const segments = buildHighlightedSegments("a12b34c", evalRes.matches);
    expect(segments.map((s) => [s.text, s.isMatch])).toEqual([
      ["a", false],
      ["12", true],
      ["b", false],
      ["34", true],
      ["c", false],
    ]);
  });
});
