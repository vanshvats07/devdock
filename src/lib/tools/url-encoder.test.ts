import { describe, expect, it } from "vitest";
import {
  decodeUrlValue,
  encodeUrlValue,
  extractQueryParams,
} from "./url-encoder";

describe("URL encoder/decoder utilities", () => {
  it("encodes and decodes URI components cleanly", () => {
    const input = "https://devdock.dev/search?q=json & regex";
    const encoded = encodeUrlValue(input, "component");
    expect(encoded.ok).toBe(true);
    expect(encoded.output).toBe(
      "https%3A%2F%2Fdevdock.dev%2Fsearch%3Fq%3Djson%20%26%20regex",
    );
    expect(decodeUrlValue(encoded.output, "component")).toEqual({
      ok: true,
      output: input,
    });
  });

  it("preserves URI delimiters in full-uri mode", () => {
    const input = "https://devdock.dev/tools?name=hello world";
    const encoded = encodeUrlValue(input, "full-uri");
    expect(encoded.ok).toBe(true);
    expect(encoded.output).toBe(
      "https://devdock.dev/tools?name=hello%20world",
    );
  });

  it("handles malformed percent-encoding gracefully", () => {
    const res = decodeUrlValue("%E0%A4%A");
    expect(res.ok).toBe(false);
    expect(res.error).toBeTruthy();
  });

  it("extracts query parameters from URLs", () => {
    const params = extractQueryParams(
      "https://devdock.dev/tools?q=hash%20gen&category=Generators",
    );
    expect(params).toEqual([
      { key: "q", value: "hash gen" },
      { key: "category", value: "Generators" },
    ]);
  });
});
