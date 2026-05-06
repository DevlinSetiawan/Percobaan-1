# Anak Pintar - Aplikasi Edukasi Anak

Aplikasi edukasi interaktif untuk anak-anak menggunakan Next.js, Tailwind CSS, dan Google Genkit untuk fitur suara (Text-to-Speech).

## Cara Menjalankan di Komputer Anda (VS Code)

1.  **Unduh Proyek**: Klik tombol **Download** (biasanya ikon tanda panah ke bawah) di panel atas atau samping Firebase Studio.
2.  **Ekstrak File**: Jika file berbentuk `.zip`, ekstrak folder tersebut.
3.  **Buka di VS Code**: Buka VS Code, pilih `File > Open Folder...`, dan pilih folder proyek yang sudah diekstrak.
4.  **Install Dependencies**: Buka terminal di VS Code (tekan `` Ctrl + ` ``) dan ketik:
    ```bash
    npm install
    ```
5.  **Setup API Key**:
    Buat file bernama `.env` di folder utama dan tambahkan kunci API Gemini Anda:
    ```
    GEMINI_API_KEY=isi_dengan_api_key_anda
    ```
6.  **Jalankan Aplikasi**:
    Di terminal VS Code, ketik:
    ```bash
    npm run dev
    ```
7.  **Buka Browser**: Akses `http://localhost:9002`.

## Fitur Utama
- **Visual Menarik**: Desain penuh warna dengan tema *kawaii* yang disukai anak-anak.
- **Suara Interaktif**: Menggunakan AI (Genkit) untuk membacakan teks setiap aktivitas.
- **Navigasi Mudah**: Tombol besar dan ikon yang intuitif untuk anak kecil.

## Teknologi
- **Next.js 15**
- **Tailwind CSS**
- **Genkit (AI/TTS)**
- **Lucide React Icons**
