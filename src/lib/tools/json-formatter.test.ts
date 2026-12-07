import { describe, expect, it } from "vitest";
import { analyzeJson } from "./json-formatter";

describe("analyzeJson", () => {
  it("formats, minifies, and reports stats for valid JSON", () => {
    const res = analyzeJson('{"b":1,"a":[true,false]}', { indent: 2 });
    expect(res.valid).toBe(true);
    expect(res.minified).toBe('{"b":1,"a":[true,false]}');
    expect(res.formatted).toContain('\n  "b": 1');
    expect(res.stats?.rootType).toBe("object");
    expect(res.stats?.keysOrItems).toBe(2);
  });

  it("sorts keys recursively when sortKeys is true", () => {
    const res = analyzeJson('{"z":1,"a":{"d":4,"c":3}}', {
      indent: 2,
      sortKeys: true,
    });
    expect(res.valid).toBe(true);
    expect(res.minified).toBe('{"a":{"c":3,"d":4},"z":1}');
  });

  it("returns structured error for invalid JSON", () => {
    const res = analyzeJson('{"name": "devdock",}');
    expect(res.valid).toBe(false);
    expect(res.error).toBeTruthy();
    expect(res.formatted).toBe("");
  });

  it("handles empty input cleanly", () => {
    const res = analyzeJson("   ");
    expect(res.valid).toBe(false);
    expect(res.error).toBe("Input is empty.");
  });
});
