import type { Metadata } from "next";
import { Base64Tool } from "@/components/tools/base64-tool";

export const metadata: Metadata = {
  title: "Base64 Encoder / Decoder",
  description:
    "Encode UTF-8 text to Base64 or Base64URL and decode Base64 strings in your browser.",
};

export default function Base64Page() {
  return <Base64Tool />;
}
