'use client';
import { useAppStore } from '@/lib/store';
import { PlayCircle, Clock, Award, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function CoursesPage() {
  const { courses } = useAppStore();

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Explore Courses</h1>
        <p className="text-gray-500">Master new skills with our gamified curriculum.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            {/* Course Image */}
            <div className="h-48 bg-gray-100 relative">
              {/* Fallback gradient if image fails */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                 <BookOpen className="text-white/20 w-24 h-24" />
              </div>
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                {course.totalLessons} Lessons
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2 mb-6 flex-1">
                {course.description}
              </p>

              {/* Meta Stats */}
              <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mb-6">
                <div className="flex items-center gap-1">
                  <Clock size={14} /> 2h 30m
                </div>
                <div className="flex items-center gap-1">
                  <Award size={14} /> Beginner
                </div>
              </div>

              {/* Action Button */}
              <Link 
                href={`/learn/${course.id}/lesson/l1`} 
                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 text-gray-900 font-semibold rounded-xl border border-gray-200 transition-colors"
              >
                <PlayCircle size={18} />
                {course.completedLessons > 0 ? 'Continue' : 'Start Course'}
              </Link>
            </div>
          </div>
        ))}

        {/* Placeholder "Coming Soon" Card */}
        <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-300 flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <PlayCircle className="text-gray-300 w-8 h-8" />
          </div>
          <h3 className="font-bold text-gray-400 text-lg">Coming Soon</h3>
          <p className="text-gray-400 text-sm mt-2">New courses added weekly.</p>
        </div>
      </div>
    </div>
  );
}