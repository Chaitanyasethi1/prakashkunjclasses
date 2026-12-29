import type { Metadata } from "next";
import { getCourseBySlug } from "@/config/courses";
import { CoursePageClient } from "@/components/CoursePageClient";

const course = getCourseBySlug("class-6-8");

export const metadata: Metadata = {
  title: course.seo.title,
  description: course.seo.description,
  alternates: { canonical: "/courses/class-6-8" },
};

export default function Class6To8Page() {
  return <CoursePageClient course={course} />;
}
