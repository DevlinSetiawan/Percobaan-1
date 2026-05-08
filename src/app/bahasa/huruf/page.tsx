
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
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-[#FF5C5C] bg-white shadow-lg hover:scale-110 active:scale-90 transition-all">
            <ChevronLeft className="text-[#FF5C5C] w-8 h-8 md:w-10 md:h-10" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-4xl font-black text-white text-kids-outline uppercase tracking-tight">ABC CERIA</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-primary bg-white shadow-lg hover:scale-110 active:scale-90 transition-all">
            <Home className="text-primary w-6 h-6 md:w-8 md:h-8" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-md px-4 my-8">
        <div 
          className="bg-white rounded-[3.5rem] p-8 md:p-10 border-[12px] border-[#FF5C5C] shadow-2xl w-full flex flex-col items-center gap-6 relative transition-all cursor-pointer"
          onClick={handlePlay}
        >
          <div className="bg-[#FF5C5C] text-white w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center text-7xl md:text-8xl font-black shadow-[0_10px_0px_rgba(0,0,0,0.1)] border-[6px] border-white mb-2 floating">
            {item.huruf}
          </div>
          
          <div className="w-full aspect-square bg-slate-50 rounded-[2.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-2 shadow-inner">
            <div className="text-slate-300 font-black text-3xl md:text-4xl uppercase tracking-widest text-center px-4 leading-tight">
              FOTO<br />{item.kata.split(' ')[0]}
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-slate-800 uppercase tracking-tight text-center text-kids-shadow">
            {item.kata}
          </h2>
          
          <div className="absolute -bottom-8 bg-[#FF5C5C] h-20 w-20 md:h-24 md:w-24 rounded-full border-[8px] border-white shadow-xl flex items-center justify-center animate-bounce-soft">
            <Volume2 className="w-10 h-10 md:w-12 md:h-12 text-white" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-sm flex justify-between gap-6 z-10 mb-10 px-4">
        <Button 
          onClick={prev} 
          className="flex-1 bg-white text-slate-700 border-[6px] border-[#FF5C5C] h-16 md:h-20 rounded-3xl font-black text-2xl shadow-[0_8px_0px_rgba(255,92,92,0.2)] active:translate-y-1 active:shadow-none transition-all"
        >
          MUNDUR
        </Button>
        <Button 
          onClick={next} 
          className="flex-1 bg-[#FF5C5C] text-white h-16 md:h-20 rounded-3xl font-black text-2xl shadow-[0_8px_0px_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none transition-all"
        >
          LANJUT
        </Button>
      </div>
    </main>
  );
}
