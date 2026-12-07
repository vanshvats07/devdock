import type { Metadata } from "next";
import { ColorConverterTool } from "@/components/tools/color-converter-tool";

export const metadata: Metadata = {
  title: "Color Converter",
  description:
    "Convert colors between HEX, RGB, and HSL with live WCAG contrast ratio checks.",
};

export default function ColorConverterPage() {
  return <ColorConverterTool />;
}
