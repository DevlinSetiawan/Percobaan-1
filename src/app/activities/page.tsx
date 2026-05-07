
import Link from 'next/link';
import Image from 'next/image';
import { ACTIVITIES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const COLORS = [
  'bg-[#F8B400]', // Yellow
  'bg-[#5FB1E8]', // Sky Blue
  'bg-[#7ED321]', // Green
  'bg-[#D0021B]', // Red
  'bg-[#F5A623]', // Orange
  'bg-[#BD10E0]', // Purple
  'bg-[#50E3C2]', // Teal
  'bg-[#4A90E2]', // Blue
];

export default function ActivitiesPage() {
  const owlMascot = PlaceHolderImages.find(img => img.id === 'mascot-owl');

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative">
      <div className="bg-pattern" />
      
      {/* Header */}
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <Link href="/">
          <Button variant="primary" size="icon" className="w-14 h-14 rounded-full bg-white border-4 border-primary shadow-lg hover:scale-110">
            <Home className="w-8 h-8 text-primary" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-5xl font-black text-white drop-shadow-[0_3px_0px_rgba(200,50,50,0.8)] uppercase tracking-tighter text-center">
          <span className="text-[#FF5C5C]">A</span>
          <span className="text-[#FFAE42]">K</span>
          <span className="text-[#FFD700]">T</span>
          <span className="text-[#4CD137]">I</span>
          <span className="text-[#487EB0]">V</span>
          <span className="text-[#4BCFFA]">I</span>
          <span className="text-[#A29BFE]">T</span>
          <span className="text-[#FF5C5C]">A</span>
          <span className="text-[#FFAE42]">S</span>
          {' '}
          <span className="text-white">HARIAN</span>
        </h1>
        <div className="w-14" /> {/* Spacer */}
      </header>

      {/* Activities Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl px-2">
        {ACTIVITIES.map((activity, index) => {
          const img = PlaceHolderImages.find(p => p.id === activity.image_path);
          const colorClass = COLORS[index % COLORS.length];
          
          return (
            <Link key={activity.id} href={`/activities/${activity.id}`} className="group">
              <div className={`${colorClass} rounded-[2rem] p-3 border-[4px] border-white shadow-lg transition-transform hover:scale-105 active:scale-95 aspect-square relative`}>
                <div className="bg-white/90 rounded-2xl w-full h-full p-2 relative">
                  <Image 
                    src={img?.imageUrl || ""} 
                    alt={activity.title} 
                    fill 
                    className="object-contain p-1"
                  />
                </div>
              </div>
              <p className="mt-2 font-black text-slate-800 text-lg uppercase text-center tracking-tighter">
                {activity.title}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Mascot at bottom right */}
      <div className="fixed bottom-4 right-4 w-24 h-24">
        <Image 
          src={owlMascot?.imageUrl || ""} 
          alt="Owl Mascot" 
          fill 
          className="object-contain"
        />
      </div>
    </main>
  );
}
