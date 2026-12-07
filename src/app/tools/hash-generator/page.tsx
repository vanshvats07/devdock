import type { Metadata } from "next";
import { HashGeneratorTool } from "@/components/tools/hash-generator-tool";

export const metadata: Metadata = {
  title: "Hash Generator",
  description:
    "Compute SHA-256, SHA-384, and SHA-512 cryptographic digests locally using Web Crypto.",
};

export default function HashGeneratorPage() {
  return <HashGeneratorTool />;
}
