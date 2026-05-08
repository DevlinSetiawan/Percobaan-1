
export interface HurufMateri {
  huruf: string;
  kata: string;
  imageHint: string;
}

export interface EjaanMateri {
  id: string;
  kata: string;
  imageHint: string;
}

export interface KalimatMateri {
  id: string;
  kalimat: string;
  imageHint: string;
}

export const HURUF_ALFABET: HurufMateri[] = [
  { huruf: 'A', kata: 'AYUNAN', imageHint: 'child swing' },
  { huruf: 'B', kata: 'BOLA', imageHint: 'bouncing ball' },
  { huruf: 'C', kata: 'CERI', imageHint: 'cherry fruit' },
  { huruf: 'D', kata: 'DOMBA', imageHint: 'sheep' },
  { huruf: 'E', kata: 'EMBER', imageHint: 'bucket' },
  { huruf: 'F', kata: 'FOTO', imageHint: 'photo camera' },
  { huruf: 'G', kata: 'GAJAH', imageHint: 'elephant' },
  { huruf: 'H', kata: 'HANDUK', imageHint: 'towel' },
  { huruf: 'I', kata: 'IKAN', imageHint: 'fish' },
  { huruf: 'J', kata: 'JERAPAH', imageHint: 'giraffe' },
  { huruf: 'K', kata: 'KUCING', imageHint: 'cat' },
  { huruf: 'L', kata: 'LAMPU', imageHint: 'lamp' },
  { huruf: 'M', kata: 'MANDI', imageHint: 'child bathing' },
  { huruf: 'N', kata: 'NASI', imageHint: 'rice bowl' },
  { huruf: 'O', kata: 'OBAT', imageHint: 'medicine' },
  { huruf: 'P', kata: 'PISANG', imageHint: 'banana' },
  { huruf: 'Q', kata: 'QURAN', imageHint: 'holy book' },
  { huruf: 'R', kata: 'ROTI', imageHint: 'bread' },
  { huruf: 'S', kata: 'SEPATU', imageHint: 'shoes' },
  { huruf: 'T', kata: 'TIDUR', imageHint: 'child sleeping' },
  { huruf: 'U', kata: 'ULAR', imageHint: 'snake' },
  { huruf: 'V', kata: 'VAS', imageHint: 'flower vase' },
  { huruf: 'W', kata: 'WORTEL', imageHint: 'carrot' },
  { huruf: 'X', kata: 'XYLOPHONE', imageHint: 'xylophone' },
  { huruf: 'Y', kata: 'YOYO', imageHint: 'yoyo toy' },
  { huruf: 'Z', kata: 'ZEBRA', imageHint: 'zebra' },
];

export const EJAAN_MATERI: EjaanMateri[] = [
  { id: 'makan', kata: 'MAKAN', imageHint: 'child eating' },
  { id: 'mandi', kata: 'MANDI', imageHint: 'child bathing' },
  { id: 'tidur', kata: 'TIDUR', imageHint: 'child sleeping' },
  { id: 'buku', kata: 'BUKU', imageHint: 'child book' },
  { id: 'baju', kata: 'BAJU', imageHint: 'dressing up' },
];

export const KALIMAT_MATERI: KalimatMateri[] = [
  { id: '1', kalimat: 'SAYA BANGUN PAGI', imageHint: 'child waking up' },
  { id: '2', kalimat: 'SAYA MANDI PAGI', imageHint: 'child bathing' },
  { id: '3', kalimat: 'SAYA MAKAN PAGI', imageHint: 'child eating' },
  { id: '4', kalimat: 'SAYA PERGI KE SEKOLAH', imageHint: 'child going to school' },
];
