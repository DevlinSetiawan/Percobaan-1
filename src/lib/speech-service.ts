
'use client';

/**
 * Layanan suara yang 100% gratis menggunakan Web Speech API bawaan perangkat.
 * Tidak menggunakan token Gemini atau API eksternal sehingga tidak ada limit kuota.
 * Dioptimalkan untuk suara bahasa Indonesia yang ramah anak.
 */
class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synth = window.speechSynthesis;
    }
  }

  /**
   * Mengucapkan teks menggunakan suara sistem yang dioptimalkan.
   * @param text Kalimat yang ingin diucapkan.
   * @param onEnd Callback saat suara selesai.
   */
  speak(text: string, onEnd?: () => void) {
    if (!this.synth) return;

    // Hentikan suara yang sedang berjalan
    this.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Konfigurasi agar suara lebih ramah anak (ceria)
    utterance.lang = 'id-ID';
    utterance.pitch = 1.2; // Sedikit lebih tinggi agar terdengar ceria/anak-anak
    utterance.rate = 0.9;  // Sedikit lebih lambat agar jelas didengar anak
    utterance.volume = 1.0;

    // Mencoba mencari suara Indonesia terbaik yang tersedia di perangkat
    const voices = this.synth.getVoices();
    const idVoice = voices.find(v => v.lang.includes('id-ID') || v.lang.includes('id_ID'));
    
    if (idVoice) {
      utterance.voice = idVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
    }

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  /**
   * Menghentikan suara yang sedang berjalan.
   */
  cancel() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }
}

export const speechService = new SpeechService();
