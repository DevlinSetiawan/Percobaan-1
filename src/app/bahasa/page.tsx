
"use client";

import Link from 'next/link';
import { Home, BookOpen, SpellCheck, Type, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { speechService } from '@/lib/speech-service';

const MODULES = [
  { id: 'huruf', title: 'HURUF', icon: Type, color: 'bg-[#FF5C5C]', path: '/bahasa/huruf' },
  { id: 'mengeja', title: 'MENGEJA', icon: SpellCheck, color: 'bg-[#5FB1E8]', path: '/bahasa/mengeja' },
  { id: 'kata', title: 'MEMBACA KATA', icon: BookOpen, color: 'bg-[#7ED321]', path: '/bahasa/kata' },
  { id: 'kalimat', title: 'MEMBACA KALIMAT', icon: MessageCircle, color: 'bg-[#F5A623]', path: '/bahasa/kalimat' },
];

export default function BahasaPage() {
  const handleClick = (title: string) => {
    speechService.speak(title);
  };

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 mt-4 px-2 z-10">
        <Link href="/">
          <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-4 border-white bg-white/50 shadow-md">
            <Home className="text-slate-700" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-5xl font-black text-white text-kids-outline uppercase">BAHASA</h1>
        <div className="w-12" />
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl z-10 px-4 mb-10">
        {MODULES.map((mod) => (
          <Link key={mod.id} href={mod.path} onClick={() => handleClick(mod.title)}>
            <div className={`${mod.color} rounded-[2.5rem] p-6 border-[6px] border-white shadow-xl flex items-center gap-6 hover:scale-105 active:scale-95 transition-all group`}>
              <div className="bg-white p-4 rounded-full border-4 border-black/5">
                <mod.icon className="w-10 h-10 md:w-14 md:h-14 text-slate-800" />
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white text-kids-shadow leading-tight">
                {mod.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
