export type TimestampUnit = "auto" | "seconds" | "milliseconds";

export interface TimestampConversion {
  ok: boolean;
  error?: string;
  detectedUnit?: "seconds" | "milliseconds" | "date-string";
  seconds?: number;
  milliseconds?: number;
  isoUtc?: string;
  utcString?: string;
  localString?: string;
  relative?: string;
}

export function formatRelativeTime(
  targetMs: number,
  nowMs: number = Date.now(),
): string {
  const diffSeconds = Math.round((targetMs - nowMs) / 1000);
  const abs = Math.abs(diffSeconds);

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (abs < 60) return rtf.format(diffSeconds, "second");
  const diffMinutes = Math.round(diffSeconds / 60);
  if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, "minute");
  const diffHours = Math.round(diffMinutes / 60);
  if (Math.abs(diffHours) < 24) return rtf.format(diffHours, "hour");
  const diffDays = Math.round(diffHours / 24);
  if (Math.abs(diffDays) < 30) return rtf.format(diffDays, "day");
  const diffMonths = Math.round(diffDays / 30);
  if (Math.abs(diffMonths) < 12) return rtf.format(diffMonths, "month");
  const diffYears = Math.round(diffDays / 365);
  return rtf.format(diffYears, "year");
}

export function convertTimestamp(
  rawInput: string,
  unit: TimestampUnit = "auto",
  nowMs: number = Date.now(),
): TimestampConversion {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter a Unix timestamp or ISO date string." };
  }

  const isNumeric = /^-?\d+(\.\d+)?$/.test(trimmed);

  let ms: number;
  let detectedUnit: "seconds" | "milliseconds" | "date-string";

  if (isNumeric) {
    const num = Number(trimmed);
    if (!Number.isFinite(num)) {
      return { ok: false, error: "Timestamp number is out of range." };
    }

    if (unit === "seconds") {
      ms = Math.trunc(num * 1000);
      detectedUnit = "seconds";
    } else if (unit === "milliseconds") {
      ms = Math.trunc(num);
      detectedUnit = "milliseconds";
    } else {
      // Auto-detect: values >= 1e11 (~1973 in ms, ~5138 in sec) are milliseconds
      if (Math.abs(num) >= 1e11) {
        ms = Math.trunc(num);
        detectedUnit = "milliseconds";
      } else {
        ms = Math.trunc(num * 1000);
        detectedUnit = "seconds";
      }
    }
  } else {
    const parsed = Date.parse(trimmed);
    if (Number.isNaN(parsed)) {
      return {
        ok: false,
        error:
          "Unrecognized timestamp or date format. Try Unix seconds (1700000000), milliseconds (1700000000000), or ISO 8601 (2026-12-07T00:00:00Z).",
      };
    }
    ms = parsed;
    detectedUnit = "date-string";
  }

  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, error: "Timestamp falls outside valid JS Date range." };
  }

  return {
    ok: true,
    detectedUnit,
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    isoUtc: date.toISOString(),
    utcString: date.toUTCString(),
    localString: date.toLocaleString(),
    relative: formatRelativeTime(ms, nowMs),
  };
}
