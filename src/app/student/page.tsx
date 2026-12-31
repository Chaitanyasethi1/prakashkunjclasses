import type { Metadata } from "next";
import { StudentPortal } from "@/components/StudentPortal";

export const metadata: Metadata = {
  title: "Student Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function StudentPage() {
  return <StudentPortal />;
}
