
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, Volume2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EJAAN_MATERI } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';

export default function MengejaPage() {
  const [index, setIndex] = useState(0);
  const [activeLetter, setActiveLetter] = useState(-1);
  const item = EJAAN_MATERI[index];

  const handleEja = async () => {
    setActiveLetter(-1);
    const letters = item.kata.split('');
    
    for (let i = 0; i < letters.length; i++) {
      setActiveLetter(i);
      speechService.speak(letters[i]);
      await new Promise(r => setTimeout(r, 800));
    }
    
    setActiveLetter(-1);
    speechService.speak(item.kata);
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
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <ChevronLeft className="text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-2xl font-black text-white text-kids-outline">AYO MENGEJA</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <Home className="text-slate-700" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[3rem] p-8 border-[8px] border-[#5FB1E8] shadow-2xl w-full max-w-lg flex flex-col items-center gap-8 z-10">
        <div className="w-full aspect-video bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
           <span className="text-slate-300 font-black text-2xl uppercase tracking-widest">{item.kata}</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {item.kata.split('').map((char, i) => (
            <div 
              key={i} 
              className={`w-12 h-16 md:w-16 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-5xl font-black border-[6px] transition-all
                ${activeLetter === i ? 'bg-[#5FB1E8] text-white border-white scale-110 shadow-lg' : 'bg-slate-100 text-slate-800 border-slate-200'}
              `}
            >
              {char}
            </div>
          ))}
        </div>

        <Button 
          onClick={handleEja} 
          className="bg-[#5FB1E8] h-16 px-10 rounded-full text-2xl font-black shadow-lg hover:scale-105 active:scale-95"
        >
          <Play className="mr-2 fill-white" /> EJA SEKARANG
        </Button>
      </div>

      <Button onClick={next} className="mt-8 bg-white text-slate-700 border-4 border-[#5FB1E8] h-14 px-12 rounded-2xl font-black text-lg z-10">KATA SELANJUTNYA</Button>
    </main>
  );
}
