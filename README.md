# Anak Pintar - Aplikasi Edukasi Anak

Aplikasi edukasi interaktif untuk anak-anak menggunakan Next.js, Tailwind CSS, dan Google Genkit untuk fitur suara (Text-to-Speech).

## Cara Menjalankan di VS Code (Lokal)

1. **Download Proyek**: Unduh seluruh folder proyek ini ke komputer Anda.
2. **Buka di VS Code**: Buka folder tersebut menggunakan VS Code.
3. **Install Dependencies**: Buka terminal di VS Code (Ctrl+`) dan jalankan:
   ```bash
   npm install
   ```
4. **Setup Environment Variables**:
   Pastikan Anda memiliki file `.env` yang berisi kunci API yang diperlukan (seperti `GEMINI_API_KEY` untuk fitur AI).
5. **Jalankan Server Pengembangan**:
   ```bash
   npm run dev
   ```
6. **Buka di Browser**: Akses `http://localhost:9002` (atau port yang muncul di terminal).

## Struktur Proyek
- `src/app`: Halaman utama dan rute aplikasi.
- `src/components`: Komponen UI yang dapat digunakan kembali (ShadCN).
- `src/ai`: Logika kecerdasan buatan menggunakan Genkit.
- `src/lib`: Data statis dan utilitas.

## Teknologi
- **Next.js 15** (App Router)
- **Tailwind CSS** (Styling)
- **Lucide React** (Icons)
- **Genkit** (AI/TTS)
- **Firebase** (Backend)
