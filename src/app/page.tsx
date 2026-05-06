import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const activitiesImg = PlaceHolderImages.find(img => img.id === 'main-menu-activities');
  const languageImg = PlaceHolderImages.find(img => img.id === 'main-menu-language');

  return (
    <main className="min-h-screen bg-[#BDE0FE] flex flex-col items-center justify-center p-6 space-y-12">
      <header className="text-center animate-bounce-soft">
        <h1 className="text-6xl md:text-8xl font-black text-white drop-shadow-[0_5px_0px_rgba(0,0,0,0.2)] tracking-tighter uppercase">
          <span className="text-rose-500">A</span>
          <span className="text-orange-500">N</span>
          <span className="text-yellow-500">A</span>
          <span className="text-green-500">K</span>
          <span className="text-blue-500"> </span>
          <span className="text-purple-500">P</span>
          <span className="text-rose-500">I</span>
          <span className="text-orange-500">N</span>
          <span className="text-yellow-500">T</span>
          <span className="text-green-500">A</span>
          <span className="text-blue-500">R</span>
        </h1>
        <p className="text-slate-700 text-2xl mt-4 font-bold bg-white/50 px-6 py-2 rounded-full inline-block">
          Ayo Belajar Sambil Bermain! 🌟
        </p>
      </header>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 px-4">
        <Link href="/activities" className="group">
          <div className="bg-white rounded-[3rem] p-6 h-full flex flex-col items-center justify-between shadow-2xl transition-all transform group-hover:scale-105 group-active:scale-95 border-[10px] border-orange-400">
            <div className="relative w-full aspect-video mb-4">
              <Image 
                src={activitiesImg?.imageUrl || ""} 
                alt="Aktivitas Harian" 
                fill 
                className="object-cover rounded-2xl"
                data-ai-hint="kids daily activities cartoon"
              />
            </div>
            <h2 className="text-4xl font-black text-slate-700 uppercase tracking-tighter">
              Aktivitas Harian
            </h2>
          </div>
        </Link>

        <Link href="#" className="group opacity-70 cursor-not-allowed">
          <div className="bg-white rounded-[3rem] p-6 h-full flex flex-col items-center justify-between shadow-2xl transition-all border-[10px] border-sky-400">
            <div className="relative w-full aspect-video mb-4">
              <Image 
                src={languageImg?.imageUrl || ""} 
                alt="Bahasa" 
                fill 
                className="object-cover rounded-2xl grayscale"
                data-ai-hint="language learning kids cartoon"
              />
            </div>
            <h2 className="text-4xl font-black text-slate-400 uppercase tracking-tighter">
              Bahasa (Segera)
            </h2>
          </div>
        </Link>
      </div>

      <footer className="text-slate-600 font-bold bg-white/30 px-4 py-1 rounded-full text-sm uppercase tracking-widest">
        © 2024 Anak Pintar Education
      </footer>
    </main>
  );
}
