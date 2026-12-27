import type { Metadata } from "next";
import { EvolutionExperience } from "@/components/evolution/EvolutionExperience";

export const metadata: Metadata = {
  title: "The Green Timeline — Plant Evolution | MYCELIUM",
  description:
    "An interactive branching journey through plant evolution: organic phylogenetic tree, freshwater charophyte ancestry, land colonization, and Silurian vascular Cooksonia.",
};

export default function EvolutionPage() {
  return <EvolutionExperience />;
}