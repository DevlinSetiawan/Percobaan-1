
"use client";

import Link from 'next/link';
import { Home, Loader2, Sparkles, PlusCircle } from 'lucide-react';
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
          <Button variant="outline" size="icon" className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border-[6px] border-primary shadow-[0_6px_0px_rgba(0,0,0,0.1)] hover:scale-110 active:scale-90 transition-all">
            <Home className="w-8 h-8 md:w-10 md:h-10 text-primary" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-6xl font-black drop-shadow-[0_4px_0px_rgba(0,0,0,0.1)] uppercase tracking-tighter text-center flex flex-wrap justify-center items-center gap-x-1 md:gap-x-2">
          <div className="flex gap-1">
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
          <div className="flex gap-1">
            <span className="text-[#FFD700] text-kids-outline">H</span>
            <span className="text-[#4CD137] text-kids-outline">A</span>
            <span className="text-[#487EB0] text-kids-outline">R</span>
            <span className="text-[#4BCFFA] text-kids-outline">I</span>
            <span className="text-[#A29BFE] text-kids-outline">A</span>
            <span className="text-[#FF5C5C] text-kids-outline">N</span>
          </div>
        </h1>
        <div className="w-14 md:w-16" /> {/* Spacer */}
      </header>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center flex-grow">
          <Loader2 className="w-16 h-16 animate-spin text-white drop-shadow-md mb-4" />
          <p className="text-white font-black text-xl uppercase tracking-widest text-kids-shadow">Memuat Dunia Seru...</p>
        </div>
      )}

      {/* Empty State / Guide */}
      {!isLoading && activities?.length === 0 && (
        <div className="flex flex-col items-center justify-center flex-grow z-10 text-center px-4 max-w-2xl py-10">
          <div className="bg-white/95 p-8 md:p-12 rounded-[3rem] border-[8px] border-dashed border-[#5FB1E8] shadow-2xl relative">
            <div className="absolute -top-10 -right-6 floating">
              <Sparkles className="w-20 h-20 text-[#FFD700] fill-[#FFD700]" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 uppercase mb-6 leading-tight">
              Ayo Mulai Petualangan!
            </h2>
            
            <p className="text-slate-600 font-bold text-lg mb-8">
              Database kamu masih kosong. Tambahkan aktivitas di Firebase Console agar muncul di sini:
            </p>
            
            <div className="text-left space-y-4 bg-slate-50 p-6 rounded-2xl border-4 border-slate-100">
              <div className="flex gap-4">
                <div className="bg-[#7ED321] text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">1</div>
                <p className="text-slate-700 font-medium">Buka tab <span className="font-black text-primary">Firestore Database</span></p>
              </div>
              <div className="flex gap-4">
                <div className="bg-[#F8B400] text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">2</div>
                <p className="text-slate-700 font-medium">Buat koleksi: <span className="bg-slate-200 px-2 py-0.5 rounded font-mono font-bold text-sm">activities_daily</span></p>
              </div>
              <div className="flex gap-4">
                <div className="bg-[#FF5C5C] text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">3</div>
                <div className="text-slate-700 font-medium">
                  <p className="mb-2">Tambahkan dokumen dengan kolom:</p>
                  <ul className="grid grid-cols-2 gap-2 text-xs md:text-sm font-mono font-bold">
                    <li className="bg-white p-2 rounded border border-slate-200">id: &quot;mandi&quot;</li>
                    <li className="bg-white p-2 rounded border border-slate-200">title: &quot;Mandi&quot;</li>
                    <li className="bg-white p-2 rounded border border-slate-200">imagePath: &quot;URL FOTO&quot;</li>
                    <li className="bg-white p-2 rounded border border-slate-200 text-slate-400">audioPath: (opsional)</li>
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-8 text-slate-400 font-black uppercase text-sm tracking-widest">
              Aplikasi akan otomatis terupdate!
            </p>
          </div>
        </div>
      )}

      {/* Activities Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 landscape:grid-cols-4 gap-6 md:gap-10 w-full max-w-5xl px-4 mb-20 z-10">
        {activities?.map((activity, index) => {
          const colorClass = COLORS[index % COLORS.length];
          
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`} className="group">
              <div className={`${colorClass} rounded-[2.5rem] md:rounded-[3rem] p-4 md:p-5 border-[6px] md:border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-110 active:scale-90 aspect-square relative`}>
                <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] w-full h-full p-2 relative border-4 border-black/5 flex items-center justify-center overflow-hidden">
                  {activity.imagePath ? (
                    <img src={activity.imagePath} alt={activity.title} className="w-full h-full object-cover rounded-[1rem] md:rounded-[1.5rem]" />
                  ) : (
                    <div className="w-full h-full bg-slate-50 rounded-[1rem] md:rounded-[1.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center floating">
                      <span className="text-slate-300 font-black text-xl md:text-2xl uppercase tracking-widest">FOTO</span>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-4 font-black text-slate-800 text-2xl md:text-3xl uppercase text-center tracking-tight text-kids-shadow leading-none">
                {activity.title}
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
