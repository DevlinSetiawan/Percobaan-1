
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
          <Button variant="outline" size="icon" className="w-10 h-10 md:w-14 md:h-14 rounded-full border-[4px] border-[#F5A623] bg-white shadow-lg">
            <ChevronLeft className="text-[#F5A623] w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-xl md:text-2xl font-black text-white text-kids-outline uppercase">CERITA SERU</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-10 h-10 md:w-14 md:h-14 rounded-full border-[4px] border-primary bg-white shadow-lg">
            <Home className="text-primary w-5 h-5" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-xl px-4 my-4">
        <div 
          className="bg-white rounded-[2.5rem] p-6 md:p-10 border-[8px] border-[#F5A623] shadow-xl w-full flex flex-col items-center gap-6 md:gap-8 relative cursor-pointer"
          onClick={handlePlay}
        >
          <div className="w-full max-w-[280px] aspect-video bg-slate-50 rounded-[1.5rem] border-[4px] border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-inner floating">
             <div className="text-slate-300 font-black text-xl md:text-3xl uppercase tracking-widest text-center px-4">
               FOTO AKTIVITAS
             </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-slate-800 text-center leading-tight tracking-tight px-2 text-kids-shadow">
            "{item.kalimat}"
          </h2>

          <div className="bg-[#F5A623] h-16 w-16 md:h-20 md:w-20 rounded-full border-[6px] border-white shadow-lg flex items-center justify-center group animate-pulse">
            <Volume2 className="w-8 h-8 md:w-10 md:h-10 text-white transition-transform group-hover:scale-110" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-xs flex justify-around gap-6 z-10 mb-10 px-4">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={prev}
          className="w-14 h-14 md:w-18 md:h-18 rounded-full border-[5px] border-white bg-white shadow-lg hover:scale-110 active:scale-90 transition-all"
        >
          <ChevronLeft className="w-8 h-8 md:w-10 md:h-10 text-slate-600" />
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={next}
          className="w-14 h-14 md:w-18 md:h-18 rounded-full border-[5px] border-white bg-[#F5A623] shadow-lg hover:scale-110 active:scale-90 transition-all"
        >
          <ChevronRight className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </Button>
      </div>
    </main>
  );
}
