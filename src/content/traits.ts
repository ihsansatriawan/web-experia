export interface Trait {
  icon: string;
  iconBg: string;
  title: string;
  desc: string;
}

export const traits: Trait[] = [
  {
    icon: '🧪',
    iconBg: '#FEF3C7',
    title: 'Learning by Doing',
    desc: 'Setiap konsep dipelajari melalui eksperimen nyata yang dilakukan anak sendiri',
  },
  {
    icon: '🗺️',
    iconBg: '#FFEDD5',
    title: 'Exploration First',
    desc: 'Anak didorong menemukan jawaban sendiri sebelum diarahkan guru',
  },
  {
    icon: '🎮',
    iconBg: '#EDE9FE',
    title: 'Fun & Engaging',
    desc: 'Aktivitas yang membuat anak lupa bahwa mereka sedang "belajar"',
  },
  {
    icon: '❓',
    iconBg: '#DCFCE7',
    title: 'Curiosity Driven',
    desc: 'Setiap sesi dimulai dari pertanyaan — bukan dari jawaban',
  },
];
