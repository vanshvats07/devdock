import type { Metadata } from "next";
import { TimestampConverterTool } from "@/components/tools/timestamp-converter-tool";

export const metadata: Metadata = {
  title: "Timestamp Converter",
  description:
    "Convert Unix epoch seconds and milliseconds to ISO 8601, UTC, local, and relative dates.",
};

export default function TimestampConverterPage() {
  return <TimestampConverterTool />;
}
