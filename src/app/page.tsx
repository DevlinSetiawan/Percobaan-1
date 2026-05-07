
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      {/* Header with Colorful Text and Strong Outline */}
      <div className="flex flex-col items-center mb-10 md:mb-16 mt-4 z-10">
        <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tight text-center leading-none text-kids-outline">
          <div className="flex gap-2 justify-center">
            <span className="text-[#FF5C5C]">B</span>
            <span className="text-[#FFAE42]">E</span>
            <span className="text-[#FFD700]">L</span>
            <span className="text-[#4CD137]">A</span>
            <span className="text-[#487EB0]">J</span>
            <span className="text-[#4BCFFA]">A</span>
            <span className="text-[#A29BFE]">R</span>
          </div>
          <div className="flex gap-2 justify-center mt-4">
            <span className="text-[#FF5C5C]">A</span>
            <span className="text-[#FFAE42]">S</span>
            <span className="text-[#FFD700]">Y</span>
            <span className="text-[#4CD137]">I</span>
            <span className="text-[#487EB0]">K</span>
            <span className="text-[#4BCFFA]">!</span>
          </div>
        </h1>
      </div>

      {/* Main Buttons - Adaptive Grid for Landscape */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 landscape:grid-cols-2 gap-8 md:gap-12 px-4 items-stretch mb-10 z-10">
        <Link href="/activities" className="group h-full">
          <div className="bg-[#5FB1E8] rounded-[3rem] md:rounded-[4rem] p-6 md:p-8 border-[8px] md:border-[10px] border-white shadow-[0_15px_0px_rgba(0,0,0,0.15)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2.5rem] p-4 w-full aspect-square max-w-[220px] md:max-w-none relative mb-6 overflow-hidden border-4 border-[#487EB0]/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200 flex items-center justify-center floating">
                <span className="text-slate-300 font-black text-2xl md:text-3xl uppercase tracking-widest">FOTO</span>
              </div>
            </div>
            <div className="flex-grow flex items-center justify-center">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                ACTIVITY<br className="hidden md:block" /> DAILY
              </h2>
            </div>
          </div>
        </Link>

        <Link href="#" className="group h-full">
          <div className="bg-[#F5A623] rounded-[3rem] md:rounded-[4rem] p-6 md:p-8 border-[8px] md:border-[10px] border-white shadow-[0_15px_0px_rgba(0,0,0,0.15)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2.5rem] p-4 w-full aspect-square max-w-[220px] md:max-w-none relative mb-6 overflow-hidden border-4 border-[#FFAE42]/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200 flex items-center justify-center floating">
                <span className="text-slate-300 font-black text-2xl md:text-3xl uppercase tracking-widest">FOTO</span>
              </div>
            </div>
            <div className="flex-grow flex items-center justify-center">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                BAHASA
              </h2>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
