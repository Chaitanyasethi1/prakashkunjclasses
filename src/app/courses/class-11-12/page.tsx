import type { Metadata } from "next";
import { getCourseBySlug } from "@/config/courses";
import { CoursePageClient } from "@/components/CoursePageClient";

const course = getCourseBySlug("class-11-12");

export const metadata: Metadata = {
  title: course.seo.title,
  description: course.seo.description,
  alternates: { canonical: "/courses/class-11-12" },
};

export default function Class11To12Page() {
  return <CoursePageClient course={course} />;
}
