import type { Metadata } from "next";
import { MarkdownPreviewTool } from "@/components/tools/markdown-preview-tool";

export const metadata: Metadata = {
  title: "Markdown Editor",
  description:
    "Write GitHub Flavored Markdown with formatting toolbar, document stats, and live preview.",
};

export default function MarkdownPreviewPage() {
  return <MarkdownPreviewTool />;
}
