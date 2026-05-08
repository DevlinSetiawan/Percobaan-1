
"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateActivityAudio } from "@/ai/flows/generate-activity-audio";

interface AudioPlayerButtonProps {
  title: string;
}

export default function AudioPlayerButton({ title }: AudioPlayerButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Pre-fetch audio on mount or title change
  useEffect(() => {
    const preload = async () => {
      setIsLoading(true);
      try {
        const result = await generateActivityAudio(title);
        setAudioUri(result.audioDataUri);
        const audio = new Audio(result.audioDataUri);
        audio.onplay = () => setIsPlaying(true);
        audio.onended = () => setIsPlaying(false);
        audioRef.current = audio;
      } catch (error) {
        console.error("Failed to preload audio:", error);
      } finally {
        setIsLoading(false);
      }
    };
    preload();
  }, [title]);

  const handlePlayAudio = async () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } else if (!isLoading) {
      // Fallback if not loaded
      setIsLoading(true);
      try {
        const result = await generateActivityAudio(title);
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
