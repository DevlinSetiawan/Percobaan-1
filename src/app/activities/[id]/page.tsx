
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
    <main className="min-h-screen bg-background flex flex-col items-center justify-between p-6 overflow-hidden">
      {/* Header with Speaker */}
      <div className="w-full flex justify-end">
        <AudioPlayerButton title={activity.title} />
      </div>

      {/* Character Image */}
      <div className="relative flex-grow flex items-center justify-center w-full max-w-lg my-8">
        <div className="absolute inset-0 bg-white/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="relative w-full aspect-square z-10">
          <Image
            src={img?.imageUrl || ""}
            alt={activity.title}
            fill
            priority
            className="object-contain drop-shadow-2xl transition-all hover:scale-105"
          />
        </div>
      </div>

      {/* Activity Title */}
      <div className="mb-12 text-center z-10">
        <h1 className="text-6xl font-bold text-white drop-shadow-lg tracking-wide uppercase">
          {activity.title}
        </h1>
      </div>

      {/* Bottom Navigation */}
      <div className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-full p-3 flex items-center justify-between shadow-xl border-2 border-white/50">
        <Link href={`/activities/${prev.id}`}>
          <Button variant="secondary" size="icon" className="w-14 h-14 rounded-full">
            <ChevronLeft className="w-8 h-8 text-white" />
          </Button>
        </Link>
        
        <Link href="/activities">
          <Button variant="primary" size="icon" className="w-14 h-14 rounded-full shadow-md">
            <Home className="w-7 h-7" />
          </Button>
        </Link>

        <Link href={`/activities/${next.id}`}>
          <Button variant="secondary" size="icon" className="w-14 h-14 rounded-full">
            <ChevronRight className="w-8 h-8 text-white" />
          </Button>
        </Link>
      </div>
    </main>
  );
}
