import { describe, expect, it } from "vitest";
import {
  formatUuid,
  generateUuidBatch,
  generateUuidV4,
  isValidUuidV4,
} from "./uuid-generator";

describe("UUID generator utilities", () => {
  it("generates valid RFC 4122 v4 UUIDs", () => {
    const id = generateUuidV4();
    expect(isValidUuidV4(id)).toBe(true);
  });

  it("generates unique batches and clamps count between 1 and 1000", () => {
    const batch = generateUuidBatch(25);
    expect(batch).toHaveLength(25);
    expect(new Set(batch).size).toBe(25);
    for (const item of batch) {
      expect(isValidUuidV4(item)).toBe(true);
    }

    expect(generateUuidBatch(0)).toHaveLength(1);
    expect(generateUuidBatch(5000)).toHaveLength(1000);
  });

  it("formats UUIDs with uppercase, hyphens, braces, and quotes", () => {
    const sample = "550e8400-e29b-41d4-a716-446655440000";
    expect(formatUuid(sample, { uppercase: true })).toBe(
      "550E8400-E29B-41D4-A716-446655440000",
    );
    expect(formatUuid(sample, { hyphens: false })).toBe(
      "550e8400e29b41d4a716446655440000",
    );
    expect(formatUuid(sample, { braces: true, quotes: true })).toBe(
      '"{550e8400-e29b-41d4-a716-446655440000}"',
    );
  });

  it("validates UUID v4 format strictly", () => {
    expect(isValidUuidV4("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
    expect(isValidUuidV4("550e8400-e29b-11d4-a716-446655440000")).toBe(false);
    expect(isValidUuidV4("not-a-uuid")).toBe(false);
  });
});
