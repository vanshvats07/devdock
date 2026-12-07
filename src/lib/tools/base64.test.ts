import { describe, expect, it } from "vitest";
import { decodeBase64, encodeBase64 } from "./base64";

describe("Base64 utilities", () => {
  it("encodes and decodes ASCII and UTF-8 emoji text cleanly", () => {
    const sample = "DevDock 🚀 — UTF-8 café";
    const encoded = encodeBase64(sample);
    expect(encoded.ok).toBe(true);
    expect(decodeBase64(encoded.output)).toEqual({ ok: true, output: sample });
  });

  it("supports Base64URL encoding and decoding without padding", () => {
    const sample = '{"sub":"1234567890","name":"DevDock"}';
    const encoded = encodeBase64(sample, { urlSafe: true });
    expect(encoded.ok).toBe(true);
    expect(encoded.output).not.toMatch(/[+/=]/);
    expect(decodeBase64(encoded.output)).toEqual({ ok: true, output: sample });
  });

  it("reports clear errors on invalid Base64 strings", () => {
    const invalid = decodeBase64("not-valid-base64!!!");
    expect(invalid.ok).toBe(false);
    expect(invalid.error).toBeTruthy();

    const badLength = decodeBase64("abcde");
    expect(badLength.ok).toBe(false);
  });
});
