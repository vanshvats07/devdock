import type { Metadata } from "next";
import { ToolsDirectory } from "@/components/tools/tools-directory";

export const metadata: Metadata = {
  title: "All Tools",
  description:
    "Browse and filter all DevDock developer utilities by category and keyword.",
};

export default function ToolsPage() {
  return <ToolsDirectory />;
}
