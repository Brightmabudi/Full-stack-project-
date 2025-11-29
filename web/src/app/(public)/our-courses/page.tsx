'use client';
import { useAppStore } from '@/lib/store';
import { CourseCard } from '@/components/course/CourseCard';

export default function OurCoursesPage() {
  const { courses } = useAppStore();

  return (
    <div className="pb-20">
      {/* Header Section */}
      <div className="my-16 px-4 md:px-0 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold text-[#0A1F44] tracking-tight mb-4">
          Courses <span className="text-[#1FE11F]">In Demand</span>
        </h1>
      </div>

      {/* Grid Layout (Will show just your 1 Java Course) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}