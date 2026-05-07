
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
      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4 items-stretch">
        <Link href="/activities" className="group h-full">
          <div className="bg-[#5FB1E8] rounded-[3.5rem] p-6 border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2.5rem] p-4 w-full aspect-square relative mb-6 overflow-hidden border-4 border-[#487EB0]/20">
              <Image 
                src={makanImg?.imageUrl || ""} 
                alt="Activity Daily" 
                fill 
                className="object-contain p-2"
                data-ai-hint="kawaii eating"
              />
            </div>
            <div className="flex-grow flex items-center justify-center min-h-[5rem]">
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                ACTIVITY<br />DAILY
              </h2>
            </div>
          </div>
        </Link>

        <Link href="#" className="group h-full">
          <div className="bg-[#F5A623] rounded-[3.5rem] p-6 border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2.5rem] p-4 w-full aspect-square relative mb-6 overflow-hidden border-4 border-[#FFAE42]/20">
              <Image 
                src={belajarImg?.imageUrl || ""} 
                alt="Bahasa" 
                fill 
                className="object-contain p-2"
                data-ai-hint="kawaii studying"
              />
            </div>
            <div className="flex-grow flex items-center justify-center min-h-[5rem]">
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                BAHASA
              </h2>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
