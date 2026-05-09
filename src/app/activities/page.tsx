
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Home, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { STATIC_ACTIVITIES, Activity } from '@/lib/data';
import { speechService } from '@/lib/speech-service';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState, useMemo } from 'react';
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';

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
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const db = useFirestore();
  
  // Mengambil data dari Firestore
  const activitiesQuery = useMemoFirebase(() => collection(db, 'activities_daily'), [db]);
  const { data: dynamicActivities, isLoading } = useCollection<Activity>(activitiesQuery);

  // Menggabungkan data statis dan dinamis
  const allActivities = useMemo(() => {
    if (!dynamicActivities || dynamicActivities.length === 0) return STATIC_ACTIVITIES;
    
    // Gabungkan: data dinamis dari user ditaruh di depan
    const mappedDynamic = dynamicActivities.map(doc => ({
      id: doc.id,
      title: doc.title,
      image_path: doc.image_path,
      quiz_prompt: doc.quiz_prompt || `Di mana gambar ${doc.title}?`
    }));
    
    return [...mappedDynamic, ...STATIC_ACTIVITIES];
  }, [dynamicActivities]);

  const handleActivityClick = (title: string) => {
    speechService.speak(title);
  };

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-x-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between mb-8 mt-4 px-2 z-10 gap-4 md:gap-8">
        <div className="flex gap-4">
          <Link href="/">
            <Button 
              variant="outline" 
              size="icon" 
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white border-[6px] border-primary shadow-lg hover:scale-110 active:scale-95 transition-all"
            >
              <Home className="w-6 h-6 md:w-10 md:h-10 text-primary" />
            </Button>
          </Link>
          <Link href="/activities/manage">
            <Button 
              variant="outline" 
              size="icon" 
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white border-[6px] border-[#7ED321] shadow-lg hover:scale-110 active:scale-95 transition-all"
            >
              <Plus className="w-6 h-6 md:w-10 md:h-10 text-[#7ED321]" />
            </Button>
          </Link>
        </div>
        
        <h1 className="text-xl md:text-3xl font-black drop-shadow-md uppercase tracking-tighter text-center flex flex-col md:flex-row justify-center items-center gap-y-2 md:gap-x-8">
          <div className="flex gap-1 cursor-pointer" onClick={() => speechService.speak("Daily Activity")}>
            <span className="text-[#FF5C5C] text-kids-outline">D</span>
            <span className="text-[#FFAE42] text-kids-outline">A</span>
            <span className="text-[#FFD700] text-kids-outline">I</span>
            <span className="text-[#4CD137] text-kids-outline">L</span>
            <span className="text-[#487EB0] text-kids-outline">Y</span>
            <span className="mx-1"></span>
            <span className="text-[#4BCFFA] text-kids-outline">A</span>
            <span className="text-[#A29BFE] text-kids-outline">C</span>
            <span className="text-[#FF5C5C] text-kids-outline">T</span>
            <span className="text-[#FFAE42] text-kids-outline">I</span>
            <span className="text-[#FFD700] text-kids-outline">V</span>
            <span className="text-[#4CD137] text-kids-outline">I</span>
            <span className="text-[#487EB0] text-kids-outline">T</span>
            <span className="text-[#4BCFFA] text-kids-outline">Y</span>
          </div>
        </h1>
        
        <div className="w-12 md:w-32 hidden md:block" />
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center gap-4 mt-20 z-10">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="font-black text-white text-kids-shadow">MEMBUKA BUKU AKTIVITAS...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl px-4 mb-20 z-10">
          {allActivities.map((activity, index) => {
            const colorClass = COLORS[index % COLORS.length];
            const hasError = imageErrors[activity.id];
            
            // Cek apakah image_path adalah URL (dari Firebase) atau ID placeholder
            const isUrl = activity.image_path.startsWith('http') || activity.image_path.startsWith('blob') || activity.image_path.includes('/');
            const displayImage = isUrl 
              ? activity.image_path 
              : PlaceHolderImages.find(img => img.id === activity.image_path)?.imageUrl;

            return (
              <Link 
                key={activity.id} 
                href={`/activities/${activity.id}`} 
                className="group"
                onClick={() => handleActivityClick(activity.title)}
              >
                <div className={`${colorClass} rounded-[1.5rem] md:rounded-[2rem] p-3 md:p-4 border-[5px] md:border-[6px] border-white shadow-xl transition-all group-hover:scale-105 active:scale-95 aspect-square relative`}>
                  <div className="bg-white rounded-[1rem] md:rounded-[1.2rem] w-full h-full p-1 relative overflow-hidden border-2 border-black/5">
                      <div className="w-full h-full bg-slate-50 rounded-[0.8rem] border-2 border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden">
                        {displayImage && !hasError ? (
                          <Image 
                            src={displayImage}
                            alt={activity.title}
                            fill
                            className="object-cover"
                            onError={() => handleImageError(activity.id)}
                            unoptimized={isUrl} // Penting untuk URL external/firebase
                          />
                        ) : (
                          <span className="text-slate-300 font-black text-xs md:text-sm uppercase tracking-widest text-kids-pop">FOTO</span>
                        )}
                      </div>
                  </div>
                </div>
                <p className="mt-2 font-black text-slate-800 text-sm md:text-lg uppercase text-center tracking-tight text-kids-shadow leading-none">
                  {activity.title}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
