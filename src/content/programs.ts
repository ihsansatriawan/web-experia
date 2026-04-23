export type ProgramVariant = 'tk' | 'sd1' | 'sd4';

export interface Program {
  variant: ProgramVariant;
  badge: string;
  title: string;
  age: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export const programs: Program[] = [
  {
    variant: 'tk',
    badge: 'TK · Usia 4–6',
    title: 'Experia Kecil',
    age: 'Taman Kanak-Kanak',
    image: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&q=80&fit=crop',
    imageAlt: 'TK activity',
    features: [
      'Sensorik & Motorik Halus',
      'Eksperimen Warna & Tekstur',
      'Storytelling Sains',
    ],
  },
  {
    variant: 'sd1',
    badge: 'SD 1–3 · Usia 7–9',
    title: 'Experia Explorer',
    age: 'Sekolah Dasar Kelas Bawah',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80&fit=crop',
    imageAlt: 'SD 1-3 experiment',
    features: [
      'Eksperimen Dasar Sains',
      'Matematika Visual & Konkret',
      'Teknologi Sederhana',
    ],
  },
  {
    variant: 'sd4',
    badge: 'SD 4–6 · Usia 10–12',
    title: 'Experia Innovate',
    age: 'Sekolah Dasar Kelas Atas',
    image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=600&q=80&fit=crop',
    imageAlt: 'SD 4-6 innovation',
    features: [
      'Proyek STEM Lanjutan',
      'Coding & Robotika Dasar',
      'Presentasi & Public Speaking',
    ],
  },
];
