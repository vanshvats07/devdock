import type { Metadata } from "next";
import { UuidGeneratorTool } from "@/components/tools/uuid-generator-tool";

export const metadata: Metadata = {
  title: "UUID Generator",
  description:
    "Generate single or bulk RFC 4122 v4 UUIDs with formatting options and validation.",
};

export default function UuidGeneratorPage() {
  return <UuidGeneratorTool />;
}
