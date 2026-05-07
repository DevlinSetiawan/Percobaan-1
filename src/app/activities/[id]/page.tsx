
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getActivityById, getNextActivity, getPreviousActivity } from '@/lib/data';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AudioPlayerButton from '@/components/AudioPlayerButton';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ActivityDetailPage({ params }: PageProps) {
  const { id } = await params;
  const activity = getActivityById(id);
  
  if (!activity) {
    notFound();
  }

  const next = getNextActivity(id);
  const prev = getPreviousActivity(id);

  return (
    <main className="min-h-screen flex flex-col items-center justify-between p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />

      {/* Top Section: Speaker and Title Info */}
      <div className="w-full flex justify-end z-20">
        <div className="bg-white rounded-full p-2 pr-6 md:p-3 md:pr-8 border-[4px] md:border-[5px] border-[#5FB1E8] shadow-xl flex items-center gap-3 md:gap-4 transition-transform hover:scale-105">
          <AudioPlayerButton title={activity.title} />
          <div className="text-left">
            <span className="block font-black text-slate-800 text-lg md:text-2xl leading-none uppercase tracking-tight">{activity.title}</span>
            <span className="text-[10px] md:text-sm font-medium text-slate-400">Suara</span>
          </div>
        </div>
      </div>

      {/* Central Illustration Area - Optimized for Landscape */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-4xl my-4 md:my-6 px-4">
        <div className="absolute inset-0 bg-white/30 rounded-full blur-[80px] md:blur-[100px] scale-110" />
        <div className="relative w-full max-w-[300px] md:max-w-md aspect-square z-10 floating flex items-center justify-center">
          <div className="bg-white rounded-[3rem] md:rounded-[4rem] p-4 md:p-8 w-full h-full border-[6px] md:border-[8px] border-white shadow-2xl flex items-center justify-center">
             <div className="w-full h-full bg-slate-50 rounded-[2rem] md:rounded-[3rem] border-4 md:border-8 border-dashed border-slate-200 flex items-center justify-center">
                <span className="text-slate-300 font-black text-2xl md:text-4xl uppercase tracking-widest text-center px-4">FOTO AKTIVITAS</span>
             </div>
          </div>
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="w-full flex flex-col items-center mb-4 md:mb-10">
        <h1 className="text-5xl md:text-8xl font-black text-slate-800 tracking-tighter uppercase text-kids-outline text-center mb-6 md:mb-8">
          {activity.title}
        </h1>

        {/* Circular Navigation Buttons - Balanced for Landscape */}
        <div className="w-full max-w-md flex items-center justify-around gap-4 px-4 pb-2 md:pb-6">
          <Link href={`/activities/${prev.id}`}>
            <Button variant="outline" size="icon" className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white border-[4px] md:border-[6px] border-[#5FB1E8] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
              <ChevronLeft className="w-10 h-10 md:w-14 md:h-14 text-[#5FB1E8] transition-transform group-hover:-translate-x-1" />
            </Button>
          </Link>
          
          <Link href="/activities">
            <Button variant="outline" size="icon" className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white border-[4px] md:border-[6px] border-[#F8B400] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
              <Home className="w-8 h-8 md:w-12 md:h-12 text-[#F8B400]" />
            </Button>
          </Link>

          <Link href={`/activities/${next.id}`}>
            <Button variant="outline" size="icon" className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white border-[4px] md:border-[6px] border-[#7ED321] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
              <ChevronRight className="w-10 h-10 md:w-14 md:h-14 text-[#7ED321] transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
