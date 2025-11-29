import { Navbar } from '@/components/layout/Navbar';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F9FB]"> {/* Light grey background from image */}
      <div className="max-w-[1440px] mx-auto p-4 md:p-8">
        <Navbar />
        <main className="mt-8 md:mt-16">
          {children}
        </main>
      </div>
    </div>
  );
}