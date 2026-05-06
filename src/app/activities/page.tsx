
import Link from 'next/link';
import Image from 'next/image';
import { ACTIVITIES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ActivitiesPage() {
  return (
    <main className="min-h-screen bg-background p-6 flex flex-col">
      <header className="flex items-center justify-between mb-8">
        <Link href="/">
          <Button variant="outline" size="icon" className="rounded-full bg-white/20 border-white text-white">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-white drop-shadow-md">Aktivitas Harian</h1>
        <Link href="/">
          <Button variant="outline" size="icon" className="rounded-full bg-white/20 border-white text-white">
            <Home className="w-6 h-6" />
          </Button>
        </Link>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-grow content-start">
        {ACTIVITIES.map((activity) => {
          const img = PlaceHolderImages.find(p => p.id === activity.image_path);
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`}>
              <div className="bg-white rounded-3xl p-4 flex flex-col items-center justify-center gap-3 shadow-lg aspect-square hover:scale-105 transition-transform cursor-pointer border-4 border-primary">
                <div className="relative w-full aspect-square">
                  <Image 
                    src={img?.imageUrl || ""} 
                    alt={activity.title} 
                    fill 
                    className="object-cover rounded-2xl"
                  />
                </div>
                <span className="font-bold text-foreground text-lg text-center leading-tight">{activity.title}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
