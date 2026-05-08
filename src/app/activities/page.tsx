
"use client";

import Link from 'next/link';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ACTIVITIES } from '@/lib/data';
import { speechService } from '@/lib/speech-service';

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
  const handleActivityClick = (title: string) => {
    speechService.speak(title);
  };

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-x-hidden">
      <div className="star-bg" />
      
      {/* Header */}
      <header className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between mb-8 mt-4 px-2 z-10 gap-4 md:gap-8">
        <Link href="/">
          <Button 
            variant="outline" 
            size="icon" 
            className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white border-[6px] border-primary shadow-[0_6px_0px_rgba(0,0,0,0.1)] hover:scale-110 active:scale-90 transition-all"
            onClick={() => speechService.speak("Beranda")}
          >
            <Home className="w-6 h-6 md:w-10 md:h-10 text-primary" />
          </Button>
        </Link>
        
        <h1 className="text-2xl md:text-4xl font-black drop-shadow-[0_4px_0px_rgba(0,0,0,0.1)] uppercase tracking-tighter text-center flex flex-col md:flex-row justify-center items-center gap-y-4 md:gap-x-12">
          <div className="flex gap-1 cursor-pointer" onClick={() => speechService.speak("Aktivitas")}>
            <span className="text-[#FF5C5C] text-kids-outline">A</span>
            <span className="text-[#FFAE42] text-kids-outline">K</span>
            <span className="text-[#FFD700] text-kids-outline">T</span>
            <span className="text-[#4CD137] text-kids-outline">I</span>
            <span className="text-[#487EB0] text-kids-outline">V</span>
            <span className="text-[#4BCFFA] text-kids-outline">I</span>
            <span className="text-[#A29BFE] text-kids-outline">T</span>
            <span className="text-[#FF5C5C] text-kids-outline">A</span>
            <span className="text-[#FFAE42] text-kids-outline">S</span>
          </div>
          <div className="flex gap-1 cursor-pointer" onClick={() => speechService.speak("Harian")}>
            <span className="text-[#FFD700] text-kids-outline">H</span>
            <span className="text-[#4CD137] text-kids-outline">A</span>
            <span className="text-[#487EB0] text-kids-outline">R</span>
            <span className="text-[#4BCFFA] text-kids-outline">I</span>
            <span className="text-[#A29BFE] text-kids-outline">A</span>
            <span className="text-[#FF5C5C] text-kids-outline">N</span>
          </div>
        </h1>
        
        <div className="w-12 md:w-16 hidden md:block" />
      </header>

      {/* Activities Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 landscape:grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl px-4 mb-20 z-10">
        {ACTIVITIES.map((activity, index) => {
          const colorClass = COLORS[index % COLORS.length];
          
          return (
            <Link 
              key={activity.id} 
              href={`/activities/${activity.id}`} 
              className="group"
              onClick={() => handleActivityClick(activity.title)}
            >
              <div className={`${colorClass} rounded-[1.5rem] md:rounded-[2rem] p-3 md:p-4 border-[5px] md:border-[6px] border-white shadow-[0_8px_0px_rgba(0,0,0,0.1)] transition-all group-hover:scale-105 active:scale-95 aspect-square relative`}>
                <div className="bg-white rounded-[1rem] md:rounded-[1.2rem] w-full h-full p-2 relative border-4 border-black/5 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-slate-50 rounded-[0.8rem] md:rounded-[1rem] border-4 border-dashed border-slate-200 flex items-center justify-center floating">
                    <span className="text-slate-300 font-black text-sm md:text-lg uppercase tracking-widest">FOTO</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 font-black text-slate-800 text-lg md:text-xl uppercase text-center tracking-tight text-kids-shadow leading-none">
                {activity.title}
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
