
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
    <main className="min-h-screen flex flex-col items-center justify-between p-6 relative">
      <div className="bg-pattern" />

      {/* Top Section: Speaker */}
      <div className="w-full flex justify-end">
        <div className="bg-white rounded-[2rem] p-3 pr-8 border-[5px] border-[#5FB1E8] shadow-xl flex items-center gap-4 transition-transform hover:scale-105">
          <AudioPlayerButton title={activity.title} />
          <div className="text-left">
            <span className="block font-black text-slate-800 text-2xl leading-none uppercase tracking-tight">{activity.title}</span>
            <span className="text-sm font-medium text-slate-400">Tekan untuk suara</span>
          </div>
        </div>
      </div>

      {/* Central Illustration Placeholder */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-lg my-6">
        <div className="absolute inset-0 bg-white/50 rounded-full blur-[100px] scale-110" />
        <div className="relative w-full aspect-square z-10 floating flex items-center justify-center">
          <div className="bg-white rounded-[4rem] p-8 w-full h-full border-[8px] border-white shadow-2xl flex items-center justify-center">
             <div className="w-full h-full bg-slate-50 rounded-[3rem] border-8 border-dashed border-slate-200 flex items-center justify-center">
                <span className="text-slate-300 font-black text-4xl uppercase tracking-widest">FOTO AKTIVITAS</span>
             </div>
          </div>
        </div>
      </div>

      {/* Bottom Title */}
      <div className="mb-10">
        <h1 className="text-7xl md:text-8xl font-black text-slate-800 tracking-tighter uppercase text-kids-outline text-center">
          {activity.title}
        </h1>
      </div>

      {/* Circular Navigation Buttons */}
      <div className="w-full max-w-md flex items-center justify-between px-4 pb-6">
        <Link href={`/activities/${prev.id}`}>
          <Button variant="outline" size="icon" className="w-24 h-24 rounded-full bg-white border-[6px] border-[#5FB1E8] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
            <ChevronLeft className="w-14 h-14 text-[#5FB1E8] transition-transform group-hover:-translate-x-1" />
          </Button>
        </Link>
        
        <Link href="/activities">
          <Button variant="outline" size="icon" className="w-24 h-24 rounded-full bg-white border-[6px] border-[#F8B400] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
            <Home className="w-12 h-12 text-[#F8B400]" />
          </Button>
        </Link>

        <Link href={`/activities/${next.id}`}>
          <Button variant="outline" size="icon" className="w-24 h-24 rounded-full bg-white border-[6px] border-[#7ED321] shadow-2xl hover:scale-110 active:scale-90 group transition-all">
            <ChevronRight className="w-14 h-14 text-[#7ED321] transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </main>
  );
}
