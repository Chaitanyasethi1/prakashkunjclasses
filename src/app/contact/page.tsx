import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Prakash Kunj Education Institute | Avantika, Rohini Sector 1",
  description:
    "Contact Pankaj Kumar at C-185, Avantika, Rohini Sector-1, Delhi 110085. Call +91 7011262841 or WhatsApp +91 8826539653 for classes VI–XII and home tuition.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
