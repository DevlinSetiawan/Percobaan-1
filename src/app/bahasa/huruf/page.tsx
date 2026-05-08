
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HURUF_ALFABET } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';

export default function HurufPage() {
  const [index, setIndex] = useState(0);
  const item = HURUF_ALFABET[index];

  const handlePlay = () => {
    speechService.speak(`${item.huruf}. ${item.kata}`);
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % HURUF_ALFABET.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + HURUF_ALFABET.length) % HURUF_ALFABET.length);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-between p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full flex justify-between items-center z-10">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-[5px] border-white bg-white/80 shadow-md">
            <ChevronLeft className="text-slate-700 w-6 h-6 md:w-8 md:h-8" />
          </Button>
        </Link>
        <h1 className="text-xl md:text-3xl font-black text-white text-kids-outline uppercase tracking-tight">ABC CERIA</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-[5px] border-white bg-white/80 shadow-md">
            <Home className="text-slate-700 w-5 h-5 md:w-7 md:h-7" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-md px-4">
        <div className="bg-white rounded-[3.5rem] p-8 border-[10px] border-[#FF5C5C] shadow-2xl w-full flex flex-col items-center gap-6 relative transition-all">
          <div className="bg-[#FF5C5C] text-white w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center text-6xl md:text-7xl font-black shadow-[0_8px_0px_rgba(0,0,0,0.1)] border-4 border-white mb-2 floating">
            {item.huruf}
          </div>
          
          <div className="w-full aspect-square bg-slate-50 rounded-[2.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-2 cursor-pointer group" onClick={handlePlay}>
            <div className="text-slate-300 font-black text-2xl md:text-3xl uppercase tracking-widest text-center px-4 group-hover:scale-110 transition-transform">
              GAMBAR<br />{item.kata.split(' ')[0]}
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tight text-center cursor-pointer text-kids-shadow" onClick={handlePlay}>
            {item.kata}
          </h2>
          
          <Button 
            onClick={handlePlay} 
            className="absolute -bottom-8 bg-[#FF5C5C] h-16 w-16 md:h-20 md:w-20 rounded-full border-[6px] border-white shadow-xl hover:scale-110 active:scale-90 transition-all"
          >
            <Volume2 className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </Button>
        </div>
      </div>

      <div className="w-full max-w-sm flex justify-between gap-6 z-10 mb-10 px-4">
        <Button 
          onClick={prev} 
          className="flex-1 bg-white text-slate-700 border-[5px] border-slate-200 h-14 md:h-16 rounded-3xl font-black text-xl shadow-[0_6px_0px_rgba(0,0,0,0.05)] active:translate-y-1 active:shadow-none transition-all"
        >
          MUNDUR
        </Button>
        <Button 
          onClick={next} 
          className="flex-1 bg-[#FF5C5C] text-white h-14 md:h-16 rounded-3xl font-black text-xl shadow-[0_6px_0px_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none transition-all"
        >
          LANJUT
        </Button>
      </div>
    </main>
  );
}
