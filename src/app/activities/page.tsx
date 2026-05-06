
import Link from 'next/link';
import Image from 'next/image';
import { ACTIVITIES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BORDER_COLORS = [
  'border-orange-400',
  'border-sky-400',
  'border-emerald-400',
  'border-indigo-400',
  'border-rose-400',
  'border-teal-400',
  'border-amber-400',
  'border-orange-500',
];

export default function ActivitiesPage() {
  return (
    <main className="min-h-screen bg-[#BDE0FE] p-4 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-6">
        <Link href="/">
          <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-white border-4 border-sky-400 shadow-lg hover:scale-105 transition-transform group">
            <Home className="w-10 h-10 text-sky-500 group-hover:text-sky-600" />
          </Button>
        </Link>
        <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)] tracking-tight text-center flex-grow uppercase">
          <span className="text-rose-500">A</span>
          <span className="text-orange-500">K</span>
          <span className="text-yellow-500">T</span>
          <span className="text-green-500">I</span>
          <span className="text-blue-500">V</span>
          <span className="text-indigo-500">I</span>
          <span className="text-purple-500">T</span>
          <span className="text-rose-500">A</span>
          <span className="text-orange-500">S</span>
          {' '}
          <span className="text-emerald-500">H</span>
          <span className="text-sky-500">A</span>
          <span className="text-amber-500">R</span>
          <span className="text-indigo-500">I</span>
          <span className="text-rose-500">A</span>
          <span className="text-orange-500">N</span>
        </h1>
        <div className="w-16 h-16 invisible" /> {/* Spacer for centering */}
      </header>

      {/* Activities Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 w-full max-w-5xl px-4">
        {ACTIVITIES.map((activity, index) => {
          const img = PlaceHolderImages.find(p => p.id === activity.image_path);
          const borderColor = BORDER_COLORS[index % BORDER_COLORS.length];
          
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`} className="group flex flex-col items-center">
              <div className={`bg-white rounded-[2rem] p-3 shadow-xl transition-all group-hover:scale-105 group-active:scale-95 border-[6px] ${borderColor} aspect-square w-full relative`}>
                <div className="relative w-full h-full">
                  <Image 
                    src={img?.imageUrl || ""} 
                    alt={activity.title} 
                    fill 
                    className="object-contain rounded-2xl p-1"
                    data-ai-hint={img?.imageHint}
                  />
                </div>
              </div>
              <span className="mt-4 font-black text-slate-700 text-xl md:text-2xl uppercase tracking-tighter drop-shadow-sm text-center">
                {activity.title}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Decorative Elements */}
      <div className="fixed bottom-4 right-4 w-24 h-24 md:w-32 md:h-32 opacity-80 pointer-events-none">
        <Image 
          src="https://picsum.photos/seed/owl-cartoon/200/200" 
          alt="owl mascot" 
          fill 
          className="object-contain"
          data-ai-hint="cartoon owl"
        />
      </div>
    </main>
  );
}
