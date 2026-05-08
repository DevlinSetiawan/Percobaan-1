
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
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <ChevronLeft className="text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-2xl font-black text-white text-kids-outline">BELAJAR HURUF</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <Home className="text-slate-700" />
          </Button>
        </Link>
      </header>

      <div className="flex flex-col items-center flex-grow justify-center z-10 w-full max-w-md">
        <div className="bg-white rounded-[3rem] p-8 border-[8px] border-[#FF5C5C] shadow-2xl w-full flex flex-col items-center gap-6 relative">
          <div className="bg-[#FF5C5C] text-white w-24 h-24 rounded-full flex items-center justify-center text-6xl font-black shadow-lg border-4 border-white mb-4">
            {item.huruf}
          </div>
          
          <div className="w-full aspect-square bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-4 cursor-pointer" onClick={handlePlay}>
            <div className="text-slate-300 font-black text-2xl uppercase tracking-widest text-center px-4">
              GAMBAR<br />{item.kata.split(' ')[0]}
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tight text-center cursor-pointer" onClick={handlePlay}>
            {item.kata}
          </h2>
          
          <Button onClick={handlePlay} className="absolute -bottom-6 bg-primary h-14 w-14 rounded-full border-4 border-white shadow-lg">
            <Volume2 />
          </Button>
        </div>
      </div>

      <div className="w-full max-w-xs flex justify-between gap-4 z-10 mb-8">
        <Button onClick={prev} className="flex-1 bg-white text-slate-700 border-4 border-slate-200 h-14 rounded-2xl font-black text-lg">SEBELUM</Button>
        <Button onClick={next} className="flex-1 bg-[#FF5C5C] text-white h-14 rounded-2xl font-black text-lg">BERIKUT</Button>
      </div>
    </main>
  );
}
