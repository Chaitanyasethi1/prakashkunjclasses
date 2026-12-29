import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Prakash Kunj Education Institute | Pankaj Kumar | Rohini Sector 1",
  description:
    "Learn about Prakash Kunj Education Institute at C-185, Avantika, Rohini Sector-1, Delhi — local, honest, concept-first coaching led by Pankaj Kumar.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutClient />;
}
