'use client';
import Link from 'next/link';
import { ShoppingCart, Infinity } from 'lucide-react';

export function Navbar() {
  const navLinks = ['Home', 'Courses', 'Create', 'Mentorship', 'Consulting', 'Contacts'];

  return (
    <nav className="w-full max-w-[1400px] mx-auto mt-6 px-4 md:px-0">
      <div className="bg-[#AFAEAF] py-4 px-8 md:px-12 rounded-full flex items-center justify-between shadow-xl shadow-gray-200/50">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#AFAEAF]">
              <Infinity size={24} strokeWidth={3} />
          </div>
          <span className="text-white text-xl font-bold tracking-wide">Academatrix</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-white/90 font-medium text-[16px]">
          {navLinks.map((link) => (
            <Link key={link} href="#" className="hover:text-white hover:scale-105 transition-all">
              {link}
            </Link>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-6">
          <button className="text-white hover:text-white/80 transition transform hover:scale-110">
            <ShoppingCart size={26} />
          </button>
          <Link
            href="/signup"
            className="bg-[#1FE11F] text-black font-bold px-8 py-3 rounded-full hover:bg-[#1bd11b] transition-all shadow-lg hover:shadow-green-400/30"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}