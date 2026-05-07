
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getActivityById, getNextActivity, getPreviousActivity } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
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

  const img = PlaceHolderImages.find(p => p.id === activity.image_path);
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
            <span className="block font-bold text-slate-800 text-2xl leading-none uppercase tracking-tight">{activity.title}</span>
            <span className="text-sm font-medium text-slate-400">Tekan untuk suara</span>
          </div>
        </div>
      </div>

      {/* Central Illustration */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-lg my-6">
        <div className="absolute inset-0 bg-white/50 rounded-full blur-[100px] scale-110" />
        <div className="relative w-full aspect-square z-10 floating">
          <Image
            src={img?.imageUrl || ""}
            alt={activity.title}
            fill
            priority
            className="object-contain drop-shadow-2xl p-8"
          />
        </div>
      </div>

      {/* Bottom Title */}
      <div className="mb-10">
        <h1 className="text-7xl md:text-8xl font-black text-slate-800 tracking-tighter uppercase text-kids-outline">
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
