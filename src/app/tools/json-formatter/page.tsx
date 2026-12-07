import type { Metadata } from "next";
import { JsonFormatterTool } from "@/components/tools/json-formatter-tool";

export const metadata: Metadata = {
  title: "JSON Formatter",
  description:
    "Format, minify, validate, and sort JSON payloads locally in your browser.",
};

export default function JsonFormatterPage() {
  return <JsonFormatterTool />;
}
