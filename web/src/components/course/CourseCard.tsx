import Image from 'next/image';
import { Course } from '@/lib/types';
import Link from 'next/link';

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/learn/${course.id}/lesson/l1`} className="block group h-full">
      <div className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 flex flex-col h-full">
        
        {/* Image */}
        <div className="relative h-64 w-full bg-gray-200 overflow-hidden">
          <Image
            src={course.coverImage}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            unoptimized
          />
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col flex-1">
          <h3 className="text-2xl font-bold text-[#0A1F44] mb-3 leading-tight group-hover:text-blue-700 transition-colors">
            {course.title}
          </h3>
          <p className="text-[#64748b] text-[15px] mb-8 flex-1 leading-relaxed line-clamp-2">
            {course.description}
          </p>

          {/* Footer Pills */}
          <div className="flex items-center justify-between mt-auto gap-4">
            <span className="px-6 py-2.5 rounded-full bg-[#F3F4F6] text-[#64748b] font-bold text-xs tracking-wider uppercase">
              {course.difficulty}
            </span>
            <span className="px-6 py-2.5 rounded-full bg-[#F3F4F6] text-[#0A1F44] font-bold text-sm">
              {course.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}