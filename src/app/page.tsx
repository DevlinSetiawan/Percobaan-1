
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const koalaMascot = PlaceHolderImages.find(img => img.id === 'mascot-koala');
  const makanImg = PlaceHolderImages.find(img => img.id === 'makan');
  const belajarImg = PlaceHolderImages.find(img => img.id === 'belajar');

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <div className="bg-pattern" />
      
      {/* Header with Mascot */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative w-24 h-24 mb-2">
          <Image 
            src={koalaMascot?.imageUrl || ""} 
            alt="Mascot Koala" 
            fill 
            className="object-contain"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-[0_4px_0px_rgba(45,116,183,1)] uppercase tracking-tight text-center">
          BELAJAR<br />ASYIK!
        </h1>
      </div>

      {/* Main Buttons */}
      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        <Link href="/activities" className="group">
          <div className="bg-[#5FB1E8] rounded-[2.5rem] p-4 border-[6px] border-white shadow-[0_10px_0px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 flex flex-col items-center">
            <div className="bg-white rounded-3xl p-4 w-full aspect-square relative mb-4">
              <Image 
                src={makanImg?.imageUrl || ""} 
                alt="Activity Daily" 
                fill 
                className="object-contain p-2"
              />
            </div>
            <h2 className="text-3xl font-black text-white uppercase text-center leading-none tracking-tighter">
              ACTIVITY<br />DAILY
            </h2>
          </div>
        </Link>

        <Link href="#" className="group">
          <div className="bg-[#F5A623] rounded-[2.5rem] p-4 border-[6px] border-white shadow-[0_10px_0px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 flex flex-col items-center">
            <div className="bg-white rounded-3xl p-4 w-full aspect-square relative mb-4">
              <Image 
                src={belajarImg?.imageUrl || ""} 
                alt="Bahasa" 
                fill 
                className="object-contain p-2"
              />
            </div>
            <h2 className="text-3xl font-black text-white uppercase text-center leading-none tracking-tighter">
              BAHASA
            </h2>
          </div>
        </Link>
      </div>
    </main>
  );
}
