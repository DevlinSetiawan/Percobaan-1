
"use client";

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { Home, ChevronLeft, Volume2, CheckCircle2 } from 'lucide-react';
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
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <ChevronLeft className="text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-2xl font-black text-white text-kids-outline">MEMBACA KATA</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white">
            <Home className="text-slate-700" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[3rem] p-8 border-[8px] border-[#7ED321] shadow-2xl w-full max-w-lg flex flex-col items-center gap-8 z-10">
        <div className="w-full aspect-square max-w-[200px] bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
           <span className="text-slate-300 font-black text-xl uppercase text-center px-4">GAMBAR {current.kata}</span>
        </div>

        <p className="text-xl md:text-2xl font-black text-slate-600 text-center">MANA TULISAN YANG BENAR?</p>

        <div className="grid grid-cols-1 gap-4 w-full">
          {options.map((opt) => (
            <Button 
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className={`h-20 text-3xl font-black rounded-2xl border-[6px] shadow-lg transition-all
                ${feedback === true && opt.id === current.id ? 'bg-[#7ED321] border-white text-white scale-105' : 'bg-slate-100 text-slate-800 border-slate-200'}
                ${feedback === false && opt.id !== current.id ? 'opacity-50' : ''}
              `}
            >
              {opt.kata}
            </Button>
          ))}
        </div>
      </div>
      
      {feedback === true && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <CheckCircle2 className="w-40 h-40 text-[#7ED321] animate-bounce" />
        </div>
      )}
    </main>
  );
}
