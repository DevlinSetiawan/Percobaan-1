
"use client";

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ChevronLeft, CheckCircle2, XCircle, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EJAAN_MATERI, EjaanMateri } from '@/lib/bahasa-data';
import { speechService } from '@/lib/speech-service';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MembacaKataPage() {
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<EjaanMateri[]>([]);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const current = EJAAN_MATERI[index];

  const generateOptions = useCallback(() => {
    // Ambil semua materi kecuali yang sedang ditanyakan
    const others = EJAAN_MATERI.filter(m => m.id !== current.id);
    // Acak materi lainnya
    const shuffled = [...others].sort(() => 0.5 - Math.random());
    // Ambil hanya 1 pengecoh (sehingga total ada 2 pilihan: 1 benar, 1 salah)
    const combined = [current, ...shuffled.slice(0, 1)].sort(() => 0.5 - Math.random());
    setOptions(combined);
  }, [current]);

  const playPrompt = useCallback(() => {
    setIsSpeaking(true);
    speechService.speak(`Mana gambar ${current.kata}?`, () => setIsSpeaking(false));
  }, [current.kata]);

  useEffect(() => {
    generateOptions();
    const timer = setTimeout(() => {
      playPrompt();
    }, 500);
    return () => clearTimeout(timer);
  }, [index, generateOptions, playPrompt]);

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
      
      <header className="w-full flex justify-between items-center z-10 mb-6">
        <Link href="/bahasa">
          <Button variant="outline" size="icon" className="w-10 h-10 md:w-14 md:h-14 rounded-full border-[4px] border-[#7ED321] bg-white shadow-lg">
            <ChevronLeft className="text-[#7ED321] w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-xl md:text-2xl font-black text-white text-kids-outline uppercase">TEBAK GAMBAR</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="w-10 h-10 md:w-14 md:h-14 rounded-full border-[4px] border-primary bg-white shadow-lg">
            <Home className="text-primary w-5 h-5" />
          </Button>
        </Link>
      </header>

      <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border-[8px] border-[#7ED321] shadow-xl w-full max-w-2xl flex flex-col items-center gap-6 z-10">
        <div 
          className="w-full py-6 bg-slate-50 rounded-[2rem] border-[4px] border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-white transition-colors"
          onClick={playPrompt}
        >
          <span className={`text-4xl md:text-6xl font-black text-slate-800 tracking-tighter uppercase text-kids-shadow ${isSpeaking ? 'scale-110 transition-transform' : ''}`}>
            {current.kata}
          </span>
          <div className={`bg-[#7ED321] p-3 rounded-full shadow-lg ${isSpeaking ? 'animate-pulse' : ''}`}>
            <Volume2 className="text-white w-8 h-8" />
          </div>
        </div>

        <p className="text-xl md:text-2xl font-black text-slate-800 text-center text-kids-shadow uppercase tracking-tight mt-2">
          MANA GAMBAR YANG PAS?
        </p>

        <div className="grid grid-cols-2 gap-6 w-full px-2 max-w-lg">
          {options.map((opt) => {
            const imageData = PlaceHolderImages.find(img => img.id === opt.imageId);
            const isCorrect = feedback === true && opt.id === current.id;
            
            return (
              <button 
                key={opt.id}
                onClick={() => handleSelect(opt)}
                className={`group relative aspect-square rounded-[2rem] border-[6px] shadow-lg transition-all active:scale-95 overflow-hidden
                  ${isCorrect ? 'border-[#7ED321] scale-105 shadow-none ring-4 ring-[#7ED321]/20' : 'border-white bg-white hover:border-slate-200'}
                  ${feedback === false && opt.id !== current.id ? 'opacity-40' : ''}
                `}
              >
                <div className="w-full h-full relative bg-slate-50">
                  {imageData ? (
                    <Image 
                      src={imageData.imageUrl}
                      alt={imageData.description}
                      fill
                      className="object-cover"
                      data-ai-hint={imageData.imageHint}
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                       <span className="text-slate-300 font-black text-xl uppercase">FOTO</span>
                    </div>
                  )}
                </div>

                {isCorrect && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#7ED321]/20 animate-in zoom-in-50">
                    <CheckCircle2 className="w-20 h-20 text-[#7ED321]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {feedback === true && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none bg-black/5 backdrop-blur-sm">
          <CheckCircle2 className="w-32 h-32 md:w-48 h-48 text-[#7ED321] animate-bounce" />
        </div>
      )}
      {feedback === false && (
        <div className="fixed bottom-10 z-50">
           <div className="bg-[#FF5C5C] text-white px-8 py-4 rounded-full font-black text-2xl shadow-xl flex items-center gap-3 animate-shake">
             <XCircle className="w-8 h-8" /> COBA LAGI!
           </div>
        </div>
      )}
    </main>
  );
}
