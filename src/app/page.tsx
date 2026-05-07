
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
      <div className="bg-pattern" />
      
      {/* Header with Colorful Text */}
      <div className="flex flex-col items-center mb-6 md:mb-10 mt-4">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight text-center leading-none text-kids-shadow">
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

      {/* Main Buttons - Adaptive Grid for Landscape */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 landscape:grid-cols-2 gap-6 md:gap-8 px-4 items-stretch mb-6">
        <Link href="/activities" className="group h-full">
          <div className="bg-[#5FB1E8] rounded-[2.5rem] md:rounded-[3.5rem] p-4 md:p-6 border-[6px] md:border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2rem] p-4 w-full aspect-square max-w-[200px] md:max-w-none relative mb-4 md:mb-6 overflow-hidden border-4 border-[#487EB0]/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-50 rounded-2xl border-4 border-dashed border-slate-200 flex items-center justify-center">
                <span className="text-slate-300 font-black text-xl md:text-2xl uppercase tracking-widest">FOTO</span>
              </div>
            </div>
            <div className="flex-grow flex items-center justify-center min-h-[3rem] md:min-h-[5rem]">
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                ACTIVITY<br className="hidden md:block" /> DAILY
              </h2>
            </div>
          </div>
        </Link>

        <Link href="#" className="group h-full">
          <div className="bg-[#F5A623] rounded-[2.5rem] md:rounded-[3.5rem] p-4 md:p-6 border-[6px] md:border-[8px] border-white shadow-[0_12px_0px_rgba(0,0,0,0.1)] transition-all hover:scale-105 active:scale-95 flex flex-col items-center h-full">
            <div className="bg-white rounded-[2rem] p-4 w-full aspect-square max-w-[200px] md:max-w-none relative mb-4 md:mb-6 overflow-hidden border-4 border-[#FFAE42]/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-50 rounded-2xl border-4 border-dashed border-slate-200 flex items-center justify-center">
                <span className="text-slate-300 font-black text-xl md:text-2xl uppercase tracking-widest">FOTO</span>
              </div>
            </div>
            <div className="flex-grow flex items-center justify-center min-h-[3rem] md:min-h-[5rem]">
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase text-center leading-[1.1] tracking-tight text-kids-shadow">
                BAHASA
              </h2>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
