import { describe, expect, it } from "vitest";
import { convertTimestamp, formatRelativeTime } from "./timestamp-converter";

describe("Timestamp converter utilities", () => {
  it("auto-detects Unix seconds and milliseconds", () => {
    const sec = convertTimestamp("1700000000", "auto", 1700000000000);
    expect(sec.ok).toBe(true);
    expect(sec.detectedUnit).toBe("seconds");
    expect(sec.milliseconds).toBe(1700000000000);
    expect(sec.isoUtc).toBe("2023-11-14T22:13:20.000Z");

    const ms = convertTimestamp("1700000000000", "auto", 1700000000000);
    expect(ms.ok).toBe(true);
    expect(ms.detectedUnit).toBe("milliseconds");
    expect(ms.seconds).toBe(1700000000);
  });

  it("parses ISO 8601 strings and handles explicit unit overrides", () => {
    const iso = convertTimestamp("2026-12-07T00:00:00.000Z");
    expect(iso.ok).toBe(true);
    expect(iso.detectedUnit).toBe("date-string");
    expect(iso.seconds).toBe(1796601600);

    const forcedMs = convertTimestamp("1000", "milliseconds");
    expect(forcedMs.ok).toBe(true);
    expect(forcedMs.isoUtc).toBe("1970-01-01T00:00:01.000Z");
  });

  it("formats relative time and rejects invalid input", () => {
    expect(formatRelativeTime(1000000 + 120000, 1000000)).toBe("in 2 minutes");
    const bad = convertTimestamp("not-a-timestamp");
    expect(bad.ok).toBe(false);
    expect(bad.error).toBeTruthy();
  });
});
