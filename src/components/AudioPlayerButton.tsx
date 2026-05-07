
"use client";

import { useState } from "react";
import { Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateActivityAudio } from "@/ai/flows/generate-activity-audio";

interface AudioPlayerButtonProps {
  title: string;
}

export default function AudioPlayerButton({ title }: AudioPlayerButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlePlayAudio = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      const result = await generateActivityAudio(title);
      const audio = new Audio(result.audioDataUri);
      
      audio.onplay = () => {
        setIsPlaying(true);
        setIsLoading(false);
      };
      
      audio.onended = () => {
        setIsPlaying(false);
      };

      await audio.play();
    } catch (error) {
      console.error("Failed to play audio:", error);
      setIsLoading(false);
      setIsPlaying(false);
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
