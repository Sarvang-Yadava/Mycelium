import type { Metadata } from "next";
import { EcosystemSimulator } from "@/components/ecosystem/EcosystemSimulator";

export const metadata: Metadata = {
  title: "Living Ecosystem Simulator — Mycelium",
  description:
    "Explore food webs, pollination networks, leaf decomposition, seasonal shifts, and forest restoration with Myco in an interactive ecosystem simulator.",
};

export default function EcosystemPage() {
  return <EcosystemSimulator />;
}
