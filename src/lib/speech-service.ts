'use client';

/**
 * Layanan suara gratis menggunakan Web Speech API.
 * Tidak menggunakan token AI, gratis selamanya, dan responsif (real-time).
 */
class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synth = window.speechSynthesis;
      // Tunggu hingga voice dimuat
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoice();
      }
      this.loadVoice();
    }
  }

  private loadVoice() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    // Cari suara Bahasa Indonesia (id-ID)
    this.voice = voices.find(v => v.lang.includes('id')) || voices[0];
  }

  /**
   * Mengucapkan teks dalam Bahasa Indonesia.
   * @param text Kalimat yang ingin diucapkan.
   * @param onEnd Callback saat suara selesai.
   */
  speak(text: string, onEnd?: () => void) {
    if (!this.synth) return;

    // Batalkan suara yang sedang berjalan agar tidak tumpang tindih
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.voice = this.voice;
    utterance.pitch = 1.2; // Sedikit lebih tinggi agar terdengar ceria untuk anak
    utterance.rate = 0.9;  // Sedikit lebih lambat agar jelas bagi anak

    if (onEnd) {
      utterance.onend = onEnd;
    }

    this.synth.speak(utterance);
  }

  cancel() {
    if (this.synth) this.synth.cancel();
  }
}

export const speechService = new SpeechService();
