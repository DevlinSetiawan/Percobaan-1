
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, Volume2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KALIMAT_MATERI } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';

export default function MembacaKalimatPage() {
  const [index, setIndex] = useState(0);
  const item = KALIMAT_MATERI[index];

  const handlePlay = () => {
    speechService.speak(item.kalimat);
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % KALIMAT_MATERI.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + KALIMAT_MATERI.length) % KALIMAT_MATERI.length);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-between p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full flex justify-between items-center z-10">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-[#F5A623] bg-white shadow-lg">
            <ChevronLeft className="text-[#F5A623] w-8 h-8" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-4xl font-black text-white text-kids-outline uppercase">CERITA SERU</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-primary bg-white shadow-lg">
            <Home className="text-primary w-6 h-6" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-2xl px-4 my-6">
        <div 
          className="bg-white rounded-[4rem] p-8 md:p-14 border-[12px] border-[#F5A623] shadow-2xl w-full flex flex-col items-center gap-10 md:gap-14 relative cursor-pointer"
          onClick={handlePlay}
        >
          <div className="w-full max-w-md aspect-video bg-slate-50 rounded-[3rem] border-[6px] border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-inner floating">
             <div className="text-slate-300 font-black text-3xl md:text-5xl uppercase tracking-widest text-center px-8 leading-tight">
               FOTO<br />AKTIVITAS
             </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-slate-800 text-center leading-[1.2] tracking-tight px-4 text-kids-shadow">
            "{item.kalimat}"
          </h2>

          <div className="bg-[#F5A623] h-24 w-24 md:h-32 md:w-32 rounded-full border-[10px] border-white shadow-2xl flex items-center justify-center group animate-pulse">
            <Volume2 className="w-12 h-12 md:w-16 md:h-16 text-white transition-transform group-hover:scale-125" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-md flex justify-around gap-8 z-10 mb-10 px-4">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={prev}
          className="w-18 h-18 md:w-24 md:h-24 rounded-full border-[8px] border-white bg-white shadow-2xl hover:scale-110 active:scale-90 transition-all"
        >
          <ChevronLeft className="w-12 h-12 md:w-16 md:h-16 text-slate-600" />
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={next}
          className="w-18 h-18 md:w-24 md:h-24 rounded-full border-[8px] border-white bg-[#F5A623] shadow-2xl hover:scale-110 active:scale-90 transition-all"
        >
          <ChevronRight className="w-12 h-12 md:w-16 md:h-16 text-white" />
        </Button>
      </div>
    </main>
  );
}
