export interface UuidFormatOptions {
  uppercase?: boolean;
  hyphens?: boolean;
  braces?: boolean;
  quotes?: boolean;
}

const UUID_V4_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function fallbackUuidV4(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;

  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(
    "",
  );
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

export function generateUuidV4(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return fallbackUuidV4();
}

export function generateUuidBatch(count: number): string[] {
  const safeCount = Math.min(1000, Math.max(1, Math.floor(count) || 1));
  return Array.from({ length: safeCount }, () => generateUuidV4());
}

export function formatUuid(
  uuid: string,
  options: UuidFormatOptions = {},
): string {
  const {
    uppercase = false,
    hyphens = true,
    braces = false,
    quotes = false,
  } = options;

  let value = hyphens ? uuid : uuid.replace(/-/g, "");
  value = uppercase ? value.toUpperCase() : value.toLowerCase();
  if (braces) value = `{${value}}`;
  if (quotes) value = `"${value}"`;
  return value;
}

export function isValidUuidV4(input: string): boolean {
  return UUID_V4_REGEX.test(input.trim());
}
