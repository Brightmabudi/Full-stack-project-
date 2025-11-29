'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Trophy, Layout, User as UserIcon, Zap } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { clsx } from 'clsx';

export function Sidebar() {
  const pathname = usePathname();
  // Safe access: Cast state to any to avoid strict type errors during dev if types aren't perfectly synced
  const user = useAppStore((state: any) => state.user);

  const navItems = [
    { label: 'Dashboard', icon: Layout, href: '/' },
    { label: 'Courses', icon: BookOpen, href: '/our-courses' }, // Updated to point to your new page
    { label: 'Leaderboard', icon: Trophy, href: '/leaderboard' },
    { label: 'Profile', icon: UserIcon, href: '/profile' },
  ];

  // 🛑 FIX: If no user is loaded yet, render nothing (or a generic loading state)
  // This prevents the "cannot read 'level' of null" crash
  if (!user) {
    return (
      <aside className="w-64 bg-gray-900 text-white h-screen flex flex-col fixed left-0 top-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-400">Academatrix</h1>
        </div>
        <div className="p-6 animate-pulse">
           <div className="h-20 bg-gray-800 rounded-lg mb-6"></div>
           <div className="space-y-4">
             <div className="h-8 bg-gray-800 rounded"></div>
             <div className="h-8 bg-gray-800 rounded"></div>
             <div className="h-8 bg-gray-800 rounded"></div>
           </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-400">Academatrix</h1>
      </div>

      {/* User Mini Stats */}
      <div className="px-6 mb-6">
        <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Level {user.level}</p>
            <p className="font-bold">{user.name}</p>
          </div>
          <div className="flex items-center text-orange-400">
            <Zap className="w-4 h-4 mr-1 fill-current" />
            <span className="font-bold">{user.streak}</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={clsx(
                "flex items-center p-3 rounded-lg transition-colors",
                isActive ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}