'use client';

/**
 * Utilitas sederhana untuk menyimpan audio base64 di memori browser (cache).
 * Ini mencegah pemanggilan API TTS berulang kali untuk kata yang sama.
 */
class AudioCache {
  private cache: Map<string, string> = new Map();

  get(text: string): string | null {
    if (typeof window === 'undefined') return null;
    return this.cache.get(text) || null;
  }

  set(text: string, dataUri: string): void {
    if (typeof window === 'undefined') return;
    this.cache.set(text, dataUri);
  }
}

export const audioCache = new AudioCache();
