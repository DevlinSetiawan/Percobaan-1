"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateActivityAudio } from "@/ai/flows/generate-activity-audio";
import { audioCache } from "@/lib/audio-cache";

interface AudioPlayerButtonProps {
  title: string;
}

export default function AudioPlayerButton({ title }: AudioPlayerButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const preload = async () => {
      // Cek cache dulu
      const cachedAudio = audioCache.get(title);
      if (cachedAudio) {
        initAudio(cachedAudio);
        return;
      }

      setIsLoading(true);
      try {
        const result = await generateActivityAudio(title);
        audioCache.set(title, result.audioDataUri);
        initAudio(result.audioDataUri);
      } catch (error) {
        console.error("Failed to preload audio:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const initAudio = (uri: string) => {
      const audio = new Audio(uri);
      audio.onplay = () => setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audioRef.current = audio;
    };

    preload();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [title]);

  const handlePlayAudio = async () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } else if (!isLoading) {
      setIsLoading(true);
      try {
        const result = await generateActivityAudio(title);
        audioCache.set(title, result.audioDataUri);
        const audio = new Audio(result.audioDataUri);
        audio.onplay = () => setIsPlaying(true);
        audio.onended = () => setIsPlaying(false);
        audioRef.current = audio;
        await audio.play();
      } catch (error) {
        console.error("Failed to play audio:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Button
      onClick={handlePlayAudio}
      variant="ghost"
      size="icon"
      className="w-12 h-12 rounded-full hover:bg-slate-100 transition-all active:scale-90"
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      ) : (
        <Volume2 className={`w-8 h-8 text-primary ${isPlaying ? 'animate-pulse' : ''}`} />
      )}
    </Button>
  );
}
