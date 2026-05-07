
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const makanImg = PlaceHolderImages.find(img => img.id === 'makan');
  const belajarImg = PlaceHolderImages.find(img => img.id === 'belajar');

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <div className="bg-pattern" />
      
      {/* Header with Colorful Text */}
      <div className="flex flex-col items-center mb-10">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight text-center leading-none text-kids-shadow">
          <div className="flex gap-1 justify-center">
            <span className="text-[#FF5C5C]">B</span>
            <span className="text-[#FFAE42]">E</span>
            <span className="text-[#FFD700]">L</span>
            <span className="text-[#4CD137]">A</span>
            <span className="text-[#487EB0]">J</span>
            <span className="text-[#4BCFFA]">A</span>
            <span className="text-[#A29BFE]">R</span>
          </div>
          <div className="flex gap-1 justify-center mt-2">
            <span className="text-[#FF5C5C]">A</span>
            <span className="text-[#FFAE42]">S</span>
            <span className="text-[#FFD700]">Y</span>
            <span className="text-[#4CD137]">I</span>
            <span className="text-[#487EB0]">K</span>
            <span className="text-[#4BCFFA]">!</span>
          </div>
        </h1>
      </div>

      {/* Main Buttons */}
      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        <Link href="/activities" className="group">
          <div className="bg-[#5FB1E8] rounded-[3rem] p-5 border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 flex flex-col items-center">
            <div className="bg-white rounded-[2rem] p-4 w-full aspect-square relative mb-4 overflow-hidden border-4 border-[#487EB0]/20">
              <Image 
                src={makanImg?.imageUrl || ""} 
                alt="Activity Daily" 
                fill 
                className="object-contain p-2"
              />
            </div>
            <h2 className="text-3xl font-bold text-white uppercase text-center leading-none tracking-tight text-kids-shadow">
              ACTIVITY<br />DAILY
            </h2>
          </div>
        </Link>

        <Link href="#" className="group">
          <div className="bg-[#F5A623] rounded-[3rem] p-5 border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 flex flex-col items-center">
            <div className="bg-white rounded-[2rem] p-4 w-full aspect-square relative mb-4 overflow-hidden border-4 border-[#FFAE42]/20">
              <Image 
                src={belajarImg?.imageUrl || ""} 
                alt="Bahasa" 
                fill 
                className="object-contain p-2"
              />
            </div>
            <h2 className="text-3xl font-bold text-white uppercase text-center leading-none tracking-tight text-kids-shadow">
              BAHASA
            </h2>
          </div>
        </Link>
      </div>
    </main>
  );
}
