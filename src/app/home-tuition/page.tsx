import type { Metadata } from "next";
import { HomeTuitionClient } from "@/components/HomeTuitionClient";

export const metadata: Metadata = {
  title: "Home Tuition in Rohini | Class 6–12 | Prakash Kunj Education Institute",
  description:
    "Looking for home tuition in Rohini? Prakash Kunj Education Institute offers 1-to-1 guidance for Classes VI–VIII (All Subjects), IX–X (Maths & Science), and XI–XII (Maths, Science & Accounts).",
  alternates: { canonical: "/home-tuition" },
};

export default function HomeTuitionPage() {
  return <HomeTuitionClient />;
}
