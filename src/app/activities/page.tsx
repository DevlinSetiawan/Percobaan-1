
import Link from 'next/link';
import { ACTIVITIES } from '@/lib/data';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const COLORS = [
  'bg-[#F8B400]', // Yellow
  'bg-[#5FB1E8]', // Sky Blue
  'bg-[#7ED321]', // Green
  'bg-[#D0021B]', // Red
  'bg-[#F5A623]', // Orange
  'bg-[#BD10E0]', // Purple
  'bg-[#50E3C2]', // Teal
  'bg-[#4A90E2]', // Blue
];

export default function ActivitiesPage() {
  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-x-hidden">
      <div className="bg-pattern" />
      
      {/* Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 mt-4 px-2">
        <Link href="/">
          <Button variant="outline" size="icon" className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border-4 border-primary shadow-lg hover:scale-110 active:scale-90 transition-all">
            <Home className="w-8 h-8 md:w-10 md:h-10 text-primary" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-6xl font-black drop-shadow-[0_4px_0px_rgba(0,0,0,0.1)] uppercase tracking-tighter text-center flex flex-wrap justify-center items-center gap-x-1 md:gap-x-2">
          <div className="flex gap-1">
            <span className="text-[#FF5C5C]">A</span>
            <span className="text-[#FFAE42]">K</span>
            <span className="text-[#FFD700]">T</span>
            <span className="text-[#4CD137]">I</span>
            <span className="text-[#487EB0]">V</span>
            <span className="text-[#4BCFFA]">I</span>
            <span className="text-[#A29BFE]">T</span>
            <span className="text-[#FF5C5C]">A</span>
            <span className="text-[#FFAE42]">S</span>
          </div>
          <div className="flex gap-1">
            <span className="text-[#FFD700]">H</span>
            <span className="text-[#4CD137]">A</span>
            <span className="text-[#487EB0]">R</span>
            <span className="text-[#4BCFFA]">I</span>
            <span className="text-[#A29BFE]">A</span>
            <span className="text-[#FF5C5C]">N</span>
          </div>
        </h1>
        <div className="w-14 md:w-16" /> {/* Spacer */}
      </header>

      {/* Activities Grid - Optimized for all orientations */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 landscape:grid-cols-4 gap-4 md:gap-8 w-full max-w-5xl px-2 mb-10">
        {ACTIVITIES.map((activity, index) => {
          const colorClass = COLORS[index % COLORS.length];
          
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`} className="group">
              <div className={`${colorClass} rounded-[2rem] md:rounded-[2.5rem] p-3 md:p-4 border-[5px] md:border-[6px] border-white shadow-[0_8px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 aspect-square relative`}>
                <div className="bg-white rounded-xl md:rounded-2xl w-full h-full p-2 relative border-4 border-black/5 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-slate-50 rounded-lg md:rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center floating">
                    <span className="text-slate-300 font-black text-lg md:text-xl uppercase tracking-widest">FOTO</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 font-black text-slate-800 text-xl md:text-2xl uppercase text-center tracking-tight text-kids-shadow">
                {activity.title}
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
