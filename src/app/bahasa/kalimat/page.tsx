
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
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <ChevronLeft className="text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-2xl font-black text-white text-kids-outline">BACA KALIMAT</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <Home className="text-slate-700" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-2xl px-4">
        <div className="bg-white rounded-[3.5rem] p-10 border-[10px] border-[#F5A623] shadow-2xl w-full flex flex-col items-center gap-10">
          <div className="w-full max-w-sm aspect-video bg-slate-50 rounded-[2.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
             <span className="text-slate-300 font-black text-2xl uppercase tracking-widest text-center px-6">VISUAL AKTIVITAS</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-slate-800 text-center leading-tight tracking-tight px-4 cursor-pointer" onClick={handlePlay}>
            "{item.kalimat}"
          </h2>

          <Button 
            onClick={handlePlay} 
            className="bg-[#F5A623] h-20 w-20 rounded-full border-[6px] border-white shadow-xl hover:scale-110 active:scale-90 transition-all"
          >
            <Volume2 className="w-10 h-10" />
          </Button>
        </div>
      </div>

      <div className="w-full max-w-md flex justify-around gap-6 z-10 mb-10">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={prev}
          className="w-16 h-16 rounded-full border-4 border-white bg-white/80 shadow-lg"
        >
          <ChevronLeft className="w-10 h-10 text-slate-600" />
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={next}
          className="w-16 h-16 rounded-full border-4 border-white bg-[#F5A623] shadow-lg"
        >
          <ChevronRight className="w-10 h-10 text-white" />
        </Button>
      </div>
    </main>
  );
}
