
export interface Activity {
  id: string;
  title: string;
  image_path: string;
  quiz_prompt: string;
  color?: string;
}

export const DAILY_ACTIVITIES: Activity[] = [
  {
    id: "1",
    title: "MINUM",
    image_path: "/images/minum.jpg",
    quiz_prompt: "Di mana gambar MINUM? Silakan pilih!",
    color: "#FFB900"
  },
  {
    id: "2",
    title: "MAKAN",
    image_path: "/images/makan.jpg",
    quiz_prompt: "Di mana gambar MAKAN? Silakan pilih!",
    color: "#5FB1E8"
  },
  {
    id: "3",
    title: "TIDUR",
    image_path: "/images/tidur.jpg",
    quiz_prompt: "Di mana gambar TIDUR? Silakan pilih!",
    color: "#7ED321"
  },
  {
    id: "4",
    title: "MANDI",
    image_path: "/images/mandi.jpg",
    quiz_prompt: "Di mana gambar MANDI? Silakan pilih!",
    color: "#D0021B"
  },
  {
    id: "5",
    title: "SIKAT GIGI",
    image_path: "/images/sikat-gigi.jpg",
    quiz_prompt: "Di mana gambar SIKAT GIGI? Silakan pilih!",
    color: "#F5A623"
  },
  {
    id: "6",
    title: "CUCI TANGAN",
    image_path: "/images/cuci-tangan.jpg",
    quiz_prompt: "Di mana gambar CUCI TANGAN? Silakan pilih!",
    color: "#BD10E0"
  },
  {
    id: "7",
    title: "PAKAI BAJU",
    image_path: "/images/pakai-baju.jpg",
    quiz_prompt: "Di mana gambar PAKAI BAJU? Silakan pilih!",
    color: "#50E3C2"
  },
  {
    id: "8",
    title: "PAKAI SEPATU",
    image_path: "/images/pakai-sepatu.jpg",
    quiz_prompt: "Di mana gambar PAKAI SEPATU? Silakan pilih!",
    color: "#4A90E2"
  },
  {
    id: "9",
    title: "AMBIL BUKU",
    image_path: "/images/ambil-buku.jpg",
    quiz_prompt: "Di mana gambar AMBIL BUKU? Silakan pilih!",
    color: "#F8E71C"
  }
];

// Alias untuk kompatibilitas dengan komponen yang sudah ada
export const STATIC_ACTIVITIES = DAILY_ACTIVITIES;
export const ACTIVITIES = DAILY_ACTIVITIES;

export function getActivityById(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities && dynamicActivities.length > 0 ? dynamicActivities : ACTIVITIES;
  return source.find(a => a.id === id);
}

export function getNextActivity(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities && dynamicActivities.length > 0 ? dynamicActivities : ACTIVITIES;
  const index = source.findIndex(a => a.id === id);
  if (index === -1 || index === source.length - 1) return source[0];
  return source[index + 1];
}

export function getPreviousActivity(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities && dynamicActivities.length > 0 ? dynamicActivities : ACTIVITIES;
  const index = source.findIndex(a => a.id === id);
  if (index === -1 || index === 0) return source[source.length - 1];
  return source[index - 1];
}
