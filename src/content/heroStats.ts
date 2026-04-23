export interface HeroStat {
  value: string;
  suffix: string;
  label: string;
}

export const heroStats: HeroStat[] = [
  { value: '500', suffix: '+', label: 'Sekolah Mitra' },
  { value: '50k', suffix: '+', label: 'Siswa Aktif' },
  { value: '98', suffix: '%', label: 'Kepuasan Guru' },
];
