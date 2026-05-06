
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const activitiesImg = PlaceHolderImages.find(img => img.id === 'main-menu-activities');
  const languageImg = PlaceHolderImages.find(img => img.id === 'main-menu-language');

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 space-y-8">
      <header className="text-center mb-8 animate-bounce-soft">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg tracking-tight">Anak Pintar</h1>
        <p className="text-white text-xl mt-2 font-medium opacity-90">Mari Belajar Sambil Bermain!</p>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <Link href="/activities" className="group">
          <div className="bg-primary hover:bg-primary/90 rounded-3xl p-8 h-80 flex flex-col items-center justify-between shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer border-8 border-white">
            <div className="relative w-full h-40">
              <Image 
                src={activitiesImg?.imageUrl || ""} 
                alt="Aktivitas Harian" 
                fill 
                className="object-cover rounded-2xl"
                data-ai-hint="daily activities"
              />
            </div>
            <h2 className="text-3xl font-bold text-primary-foreground text-center">Aktivitas Harian</h2>
          </div>
        </Link>

        <Link href="#" className="group">
          <div className="bg-secondary hover:bg-secondary/90 rounded-3xl p-8 h-80 flex flex-col items-center justify-between shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer border-8 border-white">
            <div className="relative w-full h-40">
              <Image 
                src={languageImg?.imageUrl || ""} 
                alt="Bahasa" 
                fill 
                className="object-cover rounded-2xl"
                data-ai-hint="language learning"
              />
            </div>
            <h2 className="text-3xl font-bold text-secondary-foreground text-center">Bahasa</h2>
          </div>
        </Link>
      </div>

      <footer className="mt-12 text-white/80 text-sm font-medium">
        © 2024 Anak Pintar Education
      </footer>
    </main>
  );
}
