import type { Metadata } from "next";
import { getCourseBySlug } from "@/config/courses";
import { CoursePageClient } from "@/components/CoursePageClient";

const course = getCourseBySlug("class-9-10");

export const metadata: Metadata = {
  title: course.seo.title,
  description: course.seo.description,
  alternates: { canonical: "/courses/class-9-10" },
};

export default function Class9To10Page() {
  return <CoursePageClient course={course} />;
}
