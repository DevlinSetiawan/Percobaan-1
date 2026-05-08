
'use client';

import { generateActivityAudio } from '@/ai/flows/generate-activity-audio';
import { audioCache } from '@/lib/audio-cache';

/**
 * Layanan suara menggunakan Gemini TTS melalui Genkit.
 * Menggunakan caching untuk menghindari limit kuota dan memberikan suara manusiawi yang ramah anak.
 */
class SpeechService {
  private currentAudio: HTMLAudioElement | null = null;

  /**
   * Mengucapkan teks menggunakan AI TTS.
   * @param text Kalimat yang ingin diucapkan.
   * @param onEnd Callback saat suara selesai.
   */
  async speak(text: string, onEnd?: () => void) {
    try {
      // 1. Hentikan suara yang sedang berjalan
      this.cancel();

      // 2. Cek Cache
      let audioDataUri = audioCache.get(text);

      // 3. Jika tidak ada di cache, panggil AI
      if (!audioDataUri) {
        const result = await generateActivityAudio(text);
        audioDataUri = result.audioDataUri;
        audioCache.set(text, audioDataUri);
      }

      // 4. Putar Audio
      this.currentAudio = new Audio(audioDataUri);
      
      if (onEnd) {
        this.currentAudio.onended = onEnd;
      }

      await this.currentAudio.play();
    } catch (error) {
      console.error('Gagal memutar suara AI:', error);
      // Fallback ke Web Speech API jika AI gagal/limit
      this.fallbackSpeak(text, onEnd);
    }
  }

  /**
   * Fallback menggunakan suara sistem jika API AI limit.
   */
  private fallbackSpeak(text: string, onEnd?: () => void) {
    if (typeof window === 'undefined') return;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.pitch = 1.3;
    utterance.rate = 1.0;
    if (onEnd) utterance.onend = onEnd;
    synth.speak(utterance);
  }

  cancel() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
  }
}

export const speechService = new SpeechService();
