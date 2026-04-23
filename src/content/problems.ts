export interface Problem {
  number: string;
  title: string;
  desc: string;
}

export const problems: Problem[] = [
  {
    number: '01',
    title: 'Pembelajaran Satu Arah',
    desc: 'Guru berbicara, anak mendengar. Keterlibatan aktif anak sangat minim dalam metode konvensional yang masih dominan.',
  },
  {
    number: '02',
    title: 'Hafalan Tanpa Pemahaman',
    desc: 'Anak mampu menghafal rumus tapi tidak mengerti mengapa dan bagaimana konsep itu bekerja di dunia nyata.',
  },
  {
    number: '03',
    title: 'Rasa Ingin Tahu Menurun',
    desc: 'Riset menunjukkan rasa ingin tahu anak turun drastis ketika mulai bersekolah — justru saat harusnya berkembang.',
  },
];
