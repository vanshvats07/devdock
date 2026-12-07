export interface Base64Result {
  ok: boolean;
  output: string;
  error?: string;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeBase64(
  input: string,
  options: { urlSafe?: boolean } = {},
): Base64Result {
  if (!input) {
    return { ok: true, output: "" };
  }

  try {
    const bytes = new TextEncoder().encode(input);
    let encoded = bytesToBase64(bytes);
    if (options.urlSafe) {
      encoded = encoded
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
    }
    return { ok: true, output: encoded };
  } catch (err) {
    return {
      ok: false,
      output: "",
      error: err instanceof Error ? err.message : "Unable to encode input.",
    };
  }
}

export function decodeBase64(input: string): Base64Result {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: true, output: "" };
  }

  const compact = trimmed.replace(/\s+/g, "");
  const normalized = compact.replace(/-/g, "+").replace(/_/g, "/");

  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    return {
      ok: false,
      output: "",
      error: "Input contains characters that are not valid Base64.",
    };
  }

  const remainder = normalized.length % 4;
  if (remainder === 1) {
    return {
      ok: false,
      output: "",
      error: "Invalid Base64 string length.",
    };
  }

  const padded =
    remainder === 0
      ? normalized
      : normalized + "=".repeat(4 - remainder);

  try {
    const bytes = base64ToBytes(padded);
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ok: true, output: decoded };
  } catch {
    return {
      ok: false,
      output: "",
      error: "Could not decode Base64 payload as valid UTF-8 text.",
    };
  }
}
