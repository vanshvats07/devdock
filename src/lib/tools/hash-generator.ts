export type HashAlgorithm = "SHA-256" | "SHA-384" | "SHA-512";
export type HashEncoding = "hex-lower" | "hex-upper" | "base64";

export const HASH_ALGORITHMS: readonly HashAlgorithm[] = [
  "SHA-256",
  "SHA-384",
  "SHA-512",
] as const;

function bufferToHex(buffer: ArrayBuffer, uppercase: boolean): string {
  const bytes = new Uint8Array(buffer);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(
    "",
  );
  return uppercase ? hex.toUpperCase() : hex;
}

function bufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary);
}

export async function computeDigest(
  input: string,
  algorithm: HashAlgorithm,
  encoding: HashEncoding = "hex-lower",
): Promise<string> {
  if (
    typeof globalThis.crypto === "undefined" ||
    typeof globalThis.crypto.subtle === "undefined"
  ) {
    throw new Error(
      "Web Crypto API (crypto.subtle) is unavailable in this browser context. Use HTTPS or localhost.",
    );
  }

  const data = new TextEncoder().encode(input);
  const digest = await globalThis.crypto.subtle.digest(algorithm, data);

  if (encoding === "base64") {
    return bufferToBase64(digest);
  }
  return bufferToHex(digest, encoding === "hex-upper");
}

export async function computeAllDigests(
  input: string,
  encoding: HashEncoding = "hex-lower",
): Promise<Record<HashAlgorithm, string>> {
  const entries = await Promise.all(
    HASH_ALGORITHMS.map(async (alg) => {
      const value = await computeDigest(input, alg, encoding);
      return [alg, value] as const;
    }),
  );

  return Object.fromEntries(entries) as Record<HashAlgorithm, string>;
}
