
"use client";

import Link from 'next/link';
import { Home, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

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
  const firestore = useFirestore();
  
  const activitiesQuery = useMemoFirebase(() => {
    return collection(firestore, 'activities_daily');
  }, [firestore]);

  const { data: activities, isLoading } = useCollection(activitiesQuery);

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-x-hidden">
      <div className="star-bg" />
      
      {/* Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 mt-4 px-2 z-10">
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

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center flex-grow">
          <Loader2 className="w-12 h-12 animate-spin text-white drop-shadow-md" />
          <p className="text-white font-black mt-4 uppercase tracking-widest text-kids-shadow">Memuat Aktivitas...</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && activities?.length === 0 && (
        <div className="flex flex-col items-center justify-center flex-grow z-10 text-center px-4">
          <p className="text-white font-black text-2xl md:text-4xl uppercase tracking-widest text-kids-shadow">
            Belum ada aktivitas.<br/>Ayo tambah di Firebase Console!
          </p>
        </div>
      )}

      {/* Activities Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 landscape:grid-cols-4 gap-4 md:gap-8 w-full max-w-5xl px-2 mb-10 z-10">
        {activities?.map((activity, index) => {
          const colorClass = COLORS[index % COLORS.length];
          
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`} className="group">
              <div className={`${colorClass} rounded-[2rem] md:rounded-[2.5rem] p-3 md:p-4 border-[5px] md:border-[6px] border-white shadow-[0_8px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 aspect-square relative`}>
                <div className="bg-white rounded-xl md:rounded-2xl w-full h-full p-2 relative border-4 border-black/5 flex items-center justify-center overflow-hidden">
                  {activity.imagePath ? (
                    <img src={activity.imagePath} alt={activity.title} className="w-full h-full object-cover rounded-lg md:rounded-xl" />
                  ) : (
                    <div className="w-full h-full bg-slate-50 rounded-lg md:rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center floating">
                      <span className="text-slate-300 font-black text-lg md:text-xl uppercase tracking-widest">FOTO</span>
                    </div>
                  )}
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
