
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
  { huruf: 'A', kata: 'Ambil Buku', imageHint: 'child book' },
  { huruf: 'B', kata: 'Bangun Tidur', imageHint: 'child waking up' },
  { huruf: 'C', kata: 'Cuci Tangan', imageHint: 'washing hands' },
  { huruf: 'D', kata: 'Doa', imageHint: 'child praying' },
  { huruf: 'E', kata: 'Es Krim', imageHint: 'ice cream' },
  { huruf: 'F', kata: 'Foto', imageHint: 'camera' },
  { huruf: 'G', kata: 'Gigi Bersih', imageHint: 'brushing teeth' },
  { huruf: 'H', kata: 'Handuk', imageHint: 'towel' },
  { huruf: 'I', kata: 'Istirahat', imageHint: 'resting' },
  { huruf: 'J', kata: 'Jalan Pagi', imageHint: 'walking' },
  { huruf: 'K', kata: 'Kaos Kaki', imageHint: 'socks' },
  { huruf: 'L', kata: 'Lari', imageHint: 'running' },
  { huruf: 'M', kata: 'Mandi', imageHint: 'child bathing' },
  { huruf: 'N', kata: 'Nasi', imageHint: 'rice bowl' },
  { huruf: 'O', kata: 'Olahraga', imageHint: 'child exercising' },
  { huruf: 'P', kata: 'Pakai Baju', imageHint: 'dressing up' },
  { huruf: 'Q', kata: 'Quiet (Tenang)', imageHint: 'child shushing' },
  { huruf: 'R', kata: 'Rapi', imageHint: 'tidy room' },
  { huruf: 'S', kata: 'Sikat Gigi', imageHint: 'brushing teeth' },
  { huruf: 'T', kata: 'Tidur', imageHint: 'child sleeping' },
  { huruf: 'U', kata: 'Ucap Salam', imageHint: 'child waving' },
  { huruf: 'V', kata: 'Vitamin', imageHint: 'vitamins' },
  { huruf: 'W', kata: 'Wajah Bersih', imageHint: 'washing face' },
  { huruf: 'X', kata: 'Xylophone', imageHint: 'xylophone' },
  { huruf: 'Y', kata: 'Yoghurt', imageHint: 'yoghurt' },
  { huruf: 'Z', kata: 'Zebra Cross', imageHint: 'zebra cross' },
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
