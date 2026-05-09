
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Upload, Loader2, CheckCircle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { speechService } from '@/lib/speech-service';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import Image from 'next/image';

export default function ManageActivitiesPage() {
  const router = useRouter();
  const db = useFirestore();
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !previewUrl) {
      speechService.speak("Tolong isi nama dan pilih foto dulu ya!");
      return;
    }

    setIsUploading(true);
    speechService.speak("Sabar ya, sedang menyimpan aktivitas baru...");

    try {
      // Catatan: Di prototype ini, kita menyimpan image sebagai Data URI di Firestore
      // karena Firebase Storage butuh setup bucket. Data URI cukup untuk file kecil.
      await addDocumentNonBlocking(collection(db, 'activities_daily'), {
        title: title.toUpperCase(),
        image_path: previewUrl, // Menyimpan base64 string langsung
        quiz_prompt: `Di mana gambar ${title}? Silakan pilih!`,
        createdAt: new Date().toISOString()
      });

      setIsSuccess(true);
      speechService.speak("Yey! Aktivitas baru berhasil ditambah!");
      
      setTimeout(() => {
        router.push('/activities');
      }, 2000);
    } catch (error) {
      console.error(error);
      speechService.speak("Waduh, ada masalah saat menyimpan. Coba lagi ya!");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <main className="min-h-screen p-4 flex flex-col items-center relative overflow-hidden">
      <div className="bg-pattern" />
      
      <header className="w-full max-w-2xl flex items-center justify-between mb-8 mt-4 z-10">
        <Link href="/activities">
          <Button 
            variant="outline" 
            size="icon" 
            className="w-12 h-12 rounded-full bg-white border-[6px] border-[#5FB1E8] shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-[#5FB1E8]" />
          </Button>
        </Link>
        <h1 className="text-xl md:text-2xl font-black text-white text-kids-outline uppercase">TAMBAH AKTIVITAS</h1>
        <div className="w-12" />
      </header>

      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 border-[8px] border-white shadow-2xl w-full max-w-xl z-10">
        {isSuccess ? (
          <div className="flex flex-col items-center py-10 gap-4 animate-in zoom-in-50">
            <CheckCircle className="w-24 h-24 text-[#7ED321]" />
            <h2 className="text-2xl font-black text-slate-800 uppercase text-center">BERHASIL DITAMBAH!</h2>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <Label htmlFor="title" className="text-lg font-black text-slate-700 uppercase tracking-tight">
                NAMA AKTIVITAS (Contoh: MAIN BOLA)
              </Label>
              <Input 
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="TULIS DI SINI..."
                className="h-16 rounded-2xl border-4 border-slate-100 text-xl font-bold focus:border-primary transition-all uppercase"
                disabled={isUploading}
              />
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-black text-slate-700 uppercase tracking-tight">
                PILIH FOTO AKTIVITAS
              </Label>
              <div className="relative">
                <input 
                  type="file" 
                  id="image-upload" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  disabled={isUploading}
                />
                <label 
                  htmlFor="image-upload"
                  className={`
                    flex flex-col items-center justify-center w-full aspect-video rounded-[2rem] border-4 border-dashed cursor-pointer transition-all overflow-hidden
                    ${previewUrl ? 'border-primary' : 'border-slate-200 hover:border-primary hover:bg-slate-50'}
                  `}
                >
                  {previewUrl ? (
                    <div className="relative w-full h-full">
                      <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Upload className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="w-16 h-16 text-slate-300 mb-2" />
                      <span className="font-black text-slate-400 uppercase tracking-widest">KLIK UNTUK PILIH FOTO</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isUploading || !title || !previewUrl}
              className="w-full h-20 rounded-full bg-[#7ED321] text-white text-2xl font-black shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:scale-105 active:scale-95 active:shadow-none transition-all flex gap-4"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-8 h-8 animate-spin" />
                  MENYIMPAN...
                </>
              ) : (
                <>
                  SIMPAN SEKARANG
                </>
              )}
            </Button>
          </form>
        )}
      </div>

      <p className="mt-8 text-white font-bold uppercase tracking-widest opacity-80 z-10 text-center px-6">
        Aktivitas yang kamu tambah akan muncul di halaman depan!
      </p>
    </main>
  );
}
