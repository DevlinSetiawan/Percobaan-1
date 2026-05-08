
"use client";

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, Volume2, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EJAAN_MATERI, EjaanMateri } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';

export default function MembacaKataPage() {
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<EjaanMateri[]>([]);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  
  const current = EJAAN_MATERI[index];

  const generateOptions = useCallback(() => {
    const others = EJAAN_MATERI.filter(m => m.id !== current.id);
    const shuffled = [...others].sort(() => 0.5 - Math.random());
    const combined = [current, ...shuffled.slice(0, 1)].sort(() => 0.5 - Math.random());
    setOptions(combined);
  }, [current]);

  useEffect(() => {
    generateOptions();
    speechService.speak(`Pilih kata ${current.kata}!`);
  }, [index, generateOptions, current.kata]);

  const handleSelect = (item: EjaanMateri) => {
    if (feedback !== null) return;
    
    if (item.id === current.id) {
      setFeedback(true);
      speechService.speak("Pintar sekali!");
      setTimeout(() => {
        setFeedback(null);
        setIndex((prev) => (prev + 1) % EJAAN_MATERI.length);
      }, 2000);
    } else {
      setFeedback(false);
      speechService.speak("Coba lagi ya!");
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full flex justify-between items-center z-10 mb-8">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-[#7ED321] bg-white shadow-lg">
            <ChevronLeft className="text-[#7ED321] w-8 h-8" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-4xl font-black text-white text-kids-outline uppercase">KATA PINTAR</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[6px] border-primary bg-white shadow-lg">
            <Home className="text-primary w-6 h-6" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[4rem] p-8 md:p-12 border-[12px] border-[#7ED321] shadow-2xl w-full max-w-xl flex flex-col items-center gap-10 z-10">
        <div 
          className="w-full aspect-square max-w-[280px] bg-slate-50 rounded-[3rem] border-[6px] border-dashed border-slate-200 flex items-center justify-center overflow-hidden floating shadow-inner cursor-pointer"
          onClick={() => speechService.speak(current.kata)}
        >
           <span className="text-slate-300 font-black text-4xl uppercase text-center px-6 leading-tight">
             FOTO<br />{current.kata}
           </span>
        </div>

        <p className="text-3xl md:text-4xl font-black text-slate-800 text-center text-kids-shadow leading-tight uppercase tracking-tight">
          PILIH TULISAN YANG PAS!
        </p>

        <div className="grid grid-cols-1 gap-6 w-full px-2">
          {options.map((opt) => (
            <Button 
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`h-24 md:h-28 text-4xl md:text-5xl font-black rounded-[2rem] border-[8px] shadow-[0_12px_0_rgba(0,0,0,0.1)] transition-all
                ${feedback === true && opt.id === current.id ? 'bg-[#7ED321] border-white text-white scale-105 shadow-none translate-y-2' : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:scale-102'}
                ${feedback === false && opt.id !== current.id ? 'opacity-50' : ''}
              `}
            >
              {opt.kata}
            </Button>
          ))}
        </div>
      </div>
      
      {feedback === true && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none bg-black/10 backdrop-blur-sm">
          <CheckCircle2 className="w-48 h-48 md:w-64 md:h-64 text-[#7ED321] animate-bounce" />
        </div>
      )}
      {feedback === false && (
        <div className="fixed bottom-10 z-50">
           <div className="bg-[#FF5C5C] text-white px-10 py-6 rounded-full font-black text-3xl shadow-2xl flex items-center gap-4 animate-shake">
             <XCircle className="w-10 h-10" /> COBA LAGI!
           </div>
        </div>
      )}
    </main>
  );
}
