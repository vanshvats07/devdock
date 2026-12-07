import { describe, expect, it } from "vitest";
import { computeAllDigests, computeDigest } from "./hash-generator";

describe("Hash generator utilities", () => {
  it("computes standard SHA-256, SHA-384, and SHA-512 hex digests", async () => {
    const digests = await computeAllDigests("hello", "hex-lower");
    expect(digests["SHA-256"]).toBe(
      "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
    );
    expect(digests["SHA-384"]).toHaveLength(96);
    expect(digests["SHA-512"]).toHaveLength(128);
  });

  it("supports uppercase hex and base64 output encodings", async () => {
    const upper = await computeDigest("hello", "SHA-256", "hex-upper");
    expect(upper).toBe(
      "2CF24DBA5FB0A30E26E83B2AC5B9E29E1B161E5C1FA7425E73043362938B9824",
    );

    const b64 = await computeDigest("hello", "SHA-256", "base64");
    expect(b64).toBe("LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ=");
  });
});
