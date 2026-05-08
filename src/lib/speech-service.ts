
'use client';

/**
 * Layanan suara gratis menggunakan Web Speech API.
 * Dioptimalkan untuk suara yang ramah anak.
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
   * Mengucapkan teks dalam Bahasa Indonesia dengan nada ramah anak.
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
    
    // Penyesuaian ramah anak: Pitch lebih tinggi (ceria) dan rate stabil (jelas)
    utterance.pitch = 1.4; 
    utterance.rate = 1.0;  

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
