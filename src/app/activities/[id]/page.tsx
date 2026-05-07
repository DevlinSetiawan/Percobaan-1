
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
        <div className="bg-white rounded-2xl p-2 pr-6 border-4 border-[#5FB1E8] shadow-lg flex items-center gap-3">
          <AudioPlayerButton title={activity.title} />
          <div className="text-left">
            <span className="block font-black text-slate-800 text-xl leading-none">{activity.title.toUpperCase()}</span>
            <span className="text-xs font-bold text-slate-500">({activity.title.split('-').map(s => s.toUpperCase()).join('-')})</span>
          </div>
        </div>
      </div>

      {/* Central Illustration */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-md my-4">
        <div className="absolute inset-0 bg-white/40 rounded-full blur-3xl" />
        <div className="relative w-full aspect-square z-10">
          <Image
            src={img?.imageUrl || ""}
            alt={activity.title}
            fill
            priority
            className="object-contain drop-shadow-xl"
          />
        </div>
      </div>

      {/* Bottom Title */}
      <div className="mb-8">
        <h1 className="text-7xl font-black text-slate-800 tracking-tighter drop-shadow-sm uppercase">
          {activity.title}
        </h1>
      </div>

      {/* Circular Navigation Buttons */}
      <div className="w-full max-w-md flex items-center justify-between px-4 pb-4">
        <Link href={`/activities/${prev.id}`}>
          <Button variant="outline" size="icon" className="w-20 h-20 rounded-full bg-white border-4 border-[#5FB1E8] shadow-xl hover:scale-110">
            <ChevronLeft className="w-12 h-12 text-[#5FB1E8]" />
          </Button>
        </Link>
        
        <Link href="/activities">
          <Button variant="outline" size="icon" className="w-20 h-20 rounded-full bg-white border-4 border-[#5FB1E8] shadow-xl hover:scale-110">
            <Home className="w-10 h-10 text-[#5FB1E8]" />
          </Button>
        </Link>

        <Link href={`/activities/${next.id}`}>
          <Button variant="outline" size="icon" className="w-20 h-20 rounded-full bg-white border-4 border-[#5FB1E8] shadow-xl hover:scale-110">
            <ChevronRight className="w-12 h-12 text-[#5FB1E8]" />
          </Button>
        </Link>
      </div>
    </main>
  );
}
