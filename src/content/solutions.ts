export interface Solution {
  icon: string;
  title: string;
  desc: string;
  highlight?: boolean;
}

export const solutions: Solution[] = [
  {
    icon: '📦',
    title: 'Experia Kit',
    desc: 'Paket eksperimen lengkap — alat, bahan, dan panduan — siap digunakan tanpa persiapan ekstra dari guru.',
  },
  {
    icon: '📚',
    title: 'Modul Terstruktur',
    desc: 'Kurikulum berbasis STEM dan eksplorasi yang diselaraskan dengan standar nasional dan internasional.',
  },
  {
    icon: '👩‍🏫',
    title: 'Pelatihan Fasilitator',
    desc: 'Setiap guru mendapatkan pelatihan intensif untuk memfasilitasi pembelajaran berbasis eksplorasi dengan percaya diri.',
    highlight: true,
  },
  {
    icon: '📊',
    title: 'Laporan Perkembangan',
    desc: 'Dashboard digital untuk memantau perkembangan belajar setiap anak secara real-time untuk orang tua dan sekolah.',
  },
];
