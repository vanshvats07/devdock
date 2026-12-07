import type { Metadata } from "next";
import { HomeDashboard } from "@/components/home/home-dashboard";

export const metadata: Metadata = {
  title: "DevDock — Everything developers need, in one dock.",
  description:
    "Open-source, client-side developer productivity workbench with 9 essential utilities.",
};

export default function HomePage() {
  return <HomeDashboard />;
}
