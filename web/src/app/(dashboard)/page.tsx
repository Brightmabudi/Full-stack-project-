'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PlayCircle, Award, Clock } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function DashboardHome() {
  const router = useRouter();
  const { user, courses, activeLessons, fetchCourses } = useAppStore();

  // 1. AUTH CHECK: Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push('/login');
    } else {
      fetchCourses();
    }
  }, [user, router, fetchCourses]);

  // 2. Prevent rendering if no user
  if (!user) return null;

  // 3. Loading State
  if (!courses || courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-gray-500">Loading your courses...</p>
      </div>
    );
  }

  // Get the active course
  const activeCourse = courses[0];
  const progressPercent = activeCourse.totalLessons > 0 
    ? (activeCourse.completedLessons / activeCourse.totalLessons) * 100 
    : 0;

  // Safe fallback for lesson ID
  const nextLessonId = activeLessons.length > 0 ? activeLessons[0].id : 'l1';

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}! 👋</h1>
          <p className="text-gray-500 mt-2">You have a {user.streak}-day streak going. Keep it up!</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{user.xp}</div>
            <div className="text-xs text-gray-500 uppercase font-semibold">Total XP</div>
          </div>
          <div className="w-px bg-gray-200"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500">{user.streak}</div>
            <div className="text-xs text-gray-500 uppercase font-semibold">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Continue Learning Card */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Continue Learning</h2>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-6 items-center">
          
          <div className="h-32 w-32 md:h-40 md:w-64 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 relative border border-gray-100">
             <Image 
               src={activeCourse.coverImage} 
               alt={activeCourse.title}
               fill
               className="object-contain p-4"
               priority
             />
          </div>
          
          <div className="flex-1 w-full">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold text-lg">{activeCourse.title}</h3>
              <span className="text-sm font-medium text-blue-600">{Math.round(progressPercent)}% Complete</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-4">
              <div 
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="flex gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center gap-1"><Clock size={16}/> 15m remaining</div>
              <div className="flex items-center gap-1"><Award size={16}/> +50 XP</div>
            </div>

            <Link 
              href={`/learn/${activeCourse.id}/lesson/${nextLessonId}`}
              className="inline-flex items-center justify-center px-6 py-2.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Resume Lesson
            </Link>
          </div>
        </div>
      </section>

      {/* Recommended Grid */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Your Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div key={course.id} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition cursor-pointer">
              
              <div className="h-40 bg-gray-50 rounded-lg mb-4 relative overflow-hidden flex items-center justify-center">
                 <Image 
                   src={course.coverImage} 
                   alt={course.title}
                   fill
                   className="object-contain p-4"
                 />
              </div>

              <h3 className="font-bold text-gray-900 mb-1">{course.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">{course.description}</p>
              <div className="flex justify-between items-center text-sm">
                <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md font-medium">{course.totalLessons} lessons</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}