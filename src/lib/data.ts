
export interface Activity {
  id: string;
  title: string;
  image_path: string; // Bisa berupa ID placeholder atau URL Firebase Storage
  quiz_prompt?: string;
}

// Data statis sebagai cadangan (fallback)
export const STATIC_ACTIVITIES: Activity[] = [
  { id: 'minum', title: 'Minum', image_path: 'minum', quiz_prompt: 'Di mana gambar minum? Silakan pilih!' },
  { id: 'makan', title: 'Makan', image_path: 'makan', quiz_prompt: 'Di mana gambar makan? Silakan pilih!' },
  { id: 'tidur', title: 'Tidur', image_path: 'tidur', quiz_prompt: 'Di mana gambar tidur? Silakan pilih!' },
  { id: 'mandi', title: 'Mandi', image_path: 'mandi', quiz_prompt: 'Di mana gambar mandi? Silakan pilih!' },
  { id: 'sikat-gigi', title: 'Sikat Gigi', image_path: 'sikat-gigi', quiz_prompt: 'Di mana gambar sikat gigi? Silakan pilih!' },
  { id: 'cuci-tangan', title: 'Cuci Tangan', image_path: 'cuci-tangan', quiz_prompt: 'Di mana gambar cuci tangan? Silakan pilih!' },
  { id: 'berpakaian', title: 'Pakai Baju', image_path: 'berpakaian', quiz_prompt: 'Di mana gambar pakai baju? Silakan pilih!' },
];

// Kita akan mengekspor ACTIVITIES sebagai variabel kosong yang akan diisi dari Firestore di komponen
export let ACTIVITIES: Activity[] = [...STATIC_ACTIVITIES];

export function getActivityById(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities || ACTIVITIES;
  return source.find(a => a.id === id);
}

export function getNextActivity(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities || ACTIVITIES;
  const index = source.findIndex(a => a.id === id);
  if (index === -1 || index === source.length - 1) return source[0];
  return source[index + 1];
}

export function getPreviousActivity(id: string, dynamicActivities?: Activity[]) {
  const source = dynamicActivities || ACTIVITIES;
  const index = source.findIndex(a => a.id === id);
  if (index === -1 || index === 0) return source[source.length - 1];
  return source[index - 1];
}
