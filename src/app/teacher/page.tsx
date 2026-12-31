import type { Metadata } from "next";
import { TeacherPortal } from "@/components/TeacherPortal";

export const metadata: Metadata = {
  title: "Teacher Portal | Prakash Kunj Education Institute",
  robots: { index: false, follow: false },
};

export default function TeacherPage() {
  return <TeacherPortal />;
}
