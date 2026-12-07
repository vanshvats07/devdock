import type { Metadata } from "next";
import { RegexTesterTool } from "@/components/tools/regex-tester-tool";

export const metadata: Metadata = {
  title: "Regex Tester",
  description:
    "Test regular expressions live with flags, match highlights, capture groups, and error diagnostics.",
};

export default function RegexTesterPage() {
  return <RegexTesterTool />;
}
