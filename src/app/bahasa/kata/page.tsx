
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
    speechService.speak(`Mana kata ${current.kata}?`);
  }, [index, generateOptions, current.kata]);

  const handleSelect = (item: EjaanMateri) => {
    if (feedback !== null) return;
    
    if (item.id === current.id) {
      setFeedback(true);
      speechService.speak("Hebat! Kamu benar!");
      setTimeout(() => {
        setFeedback(null);
        setIndex((prev) => (prev + 1) % EJAAN_MATERI.length);
      }, 2000);
    } else {
      setFeedback(false);
      speechService.speak("Hampir tepat, coba lagi ya!");
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full flex justify-between items-center z-10 mb-8">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-[5px] border-white bg-white/80 shadow-md">
            <ChevronLeft className="text-slate-700 w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-xl md:text-3xl font-black text-white text-kids-outline uppercase">BACA KATA</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-[5px] border-white bg-white/80 shadow-md">
            <Home className="text-slate-700 w-5 h-5" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[3.5rem] p-8 border-[10px] border-[#7ED321] shadow-2xl w-full max-w-lg flex flex-col items-center gap-8 z-10">
        <div className="w-full aspect-square max-w-[220px] bg-slate-50 rounded-[2.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden floating">
           <span className="text-slate-300 font-black text-2xl uppercase text-center px-4">
             GAMBAR<br />{current.kata}
           </span>
        </div>

        <p className="text-2xl md:text-3xl font-black text-slate-800 text-center text-kids-shadow leading-tight">
          PILIH KATA YANG BENAR!
        </p>

        <div className="grid grid-cols-1 gap-4 w-full">
          {options.map((opt) => (
            <Button 
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`h-20 text-3xl md:text-4xl font-black rounded-3xl border-[6px] shadow-[0_8px_0px_rgba(0,0,0,0.1)] transition-all
                ${feedback === true && opt.id === current.id ? 'bg-[#7ED321] border-white text-white scale-105 shadow-none translate-y-2' : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white'}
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
          <CheckCircle2 className="w-48 h-48 text-[#7ED321] animate-bounce" />
        </div>
      )}
      {feedback === false && (
        <div className="fixed bottom-10 z-50">
           <div className="bg-[#FF5C5C] text-white px-8 py-4 rounded-full font-black text-2xl shadow-xl flex items-center gap-2 animate-shake">
             <XCircle /> COBA LAGI!
           </div>
        </div>
      )}
    </main>
  );
}
