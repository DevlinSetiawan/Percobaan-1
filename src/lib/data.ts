
export interface Activity {
  id: string;
  title: string;
  image_path: string;
  quiz_prompt: string;
}

export const ACTIVITIES: Activity[] = [
  { id: 'minum', title: 'Minum', image_path: 'minum', quiz_prompt: 'Minum, di mana gambar minum? Tekan gambar minum! Minum! Minum!' },
  { id: 'makan', title: 'Makan', image_path: 'makan', quiz_prompt: 'Makan, di mana gambar makan? Tekan gambar makan! Makan! Makan!' },
  { id: 'tidur', title: 'Tidur', image_path: 'tidur', quiz_prompt: 'Tidur, di mana gambar tidur? Tekan gambar tidur! Tidur! Tidur!' },
  { id: 'mandi', title: 'Mandi', image_path: 'mandi', quiz_prompt: 'Mandi, di mana gambar mandi? Tekan gambar mandi! Mandi, mandi!' },
  { id: 'sikat-gigi', title: 'Sikat Gigi', image_path: 'sikat-gigi', quiz_prompt: 'Sikat gigi, di mana gambar sikat gigi? Tekan gambar sikat gigi! Sikat gigi!' },
  { id: 'cuci-tangan', title: 'Cuci Tangan', image_path: 'cuci-tangan', quiz_prompt: 'Cuci tangan, di mana gambar cuci tangan? Tekan gambar cuci tangan! Cuci tangan!' },
  { id: 'berpakaian', title: 'Pakai Baju', image_path: 'berpakaian', quiz_prompt: 'Pakai baju, di mana gambar pakai baju? Tekan gambar pakai baju! Pakai baju!' },
  { id: 'pakai-sepatu', title: 'Pakai Sepatu', image_path: 'pakai-sepatu', quiz_prompt: 'Pakai sepatu, di mana gambar pakai sepatu? Tekan gambar pakai sepatu! Pakai sepatu!' },
  { id: 'belajar', title: 'Ambil Buku', image_path: 'belajar', quiz_prompt: 'Ambil buku, di mana gambar buku? Tekan gambar buku! Ambil buku!' },
];

export function getActivityById(id: string) {
  return ACTIVITIES.find(a => a.id === id);
}

export function getNextActivity(id: string) {
  const index = ACTIVITIES.findIndex(a => a.id === id);
  if (index === -1 || index === ACTIVITIES.length - 1) return ACTIVITIES[0];
  return ACTIVITIES[index + 1];
}

export function getPreviousActivity(id: string) {
  const index = ACTIVITIES.findIndex(a => a.id === id);
  if (index === -1 || index === 0) return ACTIVITIES[ACTIVITIES.length - 1];
  return ACTIVITIES[index - 1];
}
