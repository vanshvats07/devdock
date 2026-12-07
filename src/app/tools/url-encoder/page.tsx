import type { Metadata } from "next";
import { UrlEncoderTool } from "@/components/tools/url-encoder-tool";

export const metadata: Metadata = {
  title: "URL Encoder / Decoder",
  description:
    "Percent-encode or decode URLs, URI components, and inspect query parameters locally.",
};

export default function UrlEncoderPage() {
  return <UrlEncoderTool />;
}
