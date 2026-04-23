export interface Step {
  number: string;
  icon: string;
  title: string;
  desc: string;
}

export const steps: Step[] = [
  {
    number: '1',
    icon: '📋',
    title: 'Konsultasi & Assessment',
    desc: 'Tim kami menilai kebutuhan sekolah dan merancang program yang tepat sasaran',
  },
  {
    number: '2',
    icon: '🎓',
    title: 'Pelatihan Guru',
    desc: 'Workshop intensif agar seluruh guru siap memfasilitasi pembelajaran Experia',
  },
  {
    number: '3',
    icon: '🚀',
    title: 'Implementasi Program',
    desc: 'Kit dan modul dikirim — anak mulai bereksplorasi dari hari pertama',
  },
  {
    number: '4',
    icon: '📈',
    title: 'Monitor & Evaluasi',
    desc: 'Laporan berkala dan pendampingan berkelanjutan memastikan dampak nyata terukur',
  },
];
