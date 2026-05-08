
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, Volume2, Play, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EJAAN_MATERI } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';

export default function MengejaPage() {
  const [index, setIndex] = useState(0);
  const [activeLetter, setActiveLetter] = useState(-1);
  const [isSpelling, setIsSpelling] = useState(false);
  const item = EJAAN_MATERI[index];

  const handleEja = async () => {
    if (isSpelling) return;
    setIsSpelling(true);
    setActiveLetter(-1);
    const letters = item.kata.split('');
    
    for (let i = 0; i < letters.length; i++) {
      setActiveLetter(i);
      speechService.speak(letters[i]);
      await new Promise(r => setTimeout(r, 900));
    }
    
    setActiveLetter(-1);
    speechService.speak(item.kata);
    setIsSpelling(false);
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % EJAAN_MATERI.length);
    setActiveLetter(-1);
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full flex justify-between items-center z-10 mb-8">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-[#5FB1E8] bg-white shadow-lg">
            <ChevronLeft className="text-[#5FB1E8] w-8 h-8" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-4xl font-black text-white text-kids-outline uppercase">EJA AJAIB</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-primary bg-white shadow-lg">
            <Home className="text-primary w-6 h-6" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[4rem] p-8 md:p-12 border-[12px] border-[#5FB1E8] shadow-2xl w-full max-w-xl flex flex-col items-center gap-10 z-10 relative">
        <div className="w-full aspect-video bg-slate-50 rounded-[2.5rem] border-[5px] border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-inner group relative">
           <div className="text-slate-300 font-black text-4xl md:text-6xl uppercase tracking-[0.2em] group-hover:scale-110 transition-transform">
             FOTO {item.kata}
           </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {item.kata.split('').map((char, i) => (
            <div 
              key={i} 
              className={`w-16 h-24 md:w-20 md:h-28 rounded-[2rem] flex items-center justify-center text-5xl md:text-7xl font-black border-[8px] transition-all duration-300 shadow-md
                ${activeLetter === i ? 'bg-[#5FB1E8] text-white border-white scale-110 shadow-xl -translate-y-4' : 'bg-slate-50 text-slate-800 border-slate-200'}
              `}
              onClick={() => speechService.speak(char)}
            >
              {char}
            </div>
          ))}
        </div>

        <div className="w-full px-4">
          <Button 
            onClick={handleEja} 
            disabled={isSpelling}
            className="w-full bg-[#5FB1E8] h-20 md:h-24 rounded-full text-2xl md:text-3xl font-black shadow-[0_10px_0_rgba(0,0,0,0.15)] hover:scale-105 active:scale-95 active:shadow-none transition-all disabled:opacity-50 flex gap-4"
          >
            {isSpelling ? <RefreshCw className="w-10 h-10 animate-spin" /> : <Play className="w-10 h-10 fill-white" />} 
            {isSpelling ? 'MENGEJA...' : 'EJA SEKARANG'}
          </Button>
        </div>
      </div>

      <Button 
        onClick={next} 
        disabled={isSpelling}
        className="mt-12 bg-white text-slate-700 border-[8px] border-[#5FB1E8] h-16 md:h-20 px-12 rounded-full font-black text-2xl z-10 shadow-xl hover:bg-slate-50 transition-all hover:scale-105"
      >
        KATA LAINNYA
      </Button>
    </main>
  );
}
