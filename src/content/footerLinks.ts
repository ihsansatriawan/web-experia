export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Program',
    links: [
      { label: 'Experia Kecil (TK)', href: '#' },
      { label: 'Experia Explorer', href: '#' },
      { label: 'Experia Innovate', href: '#' },
    ],
  },
  {
    heading: 'Nalaria',
    links: [
      { label: 'Tentang Kami', href: '#' },
      { label: 'Tim Riset', href: '#' },
      { label: 'Publikasi', href: '#' },
      { label: 'Karir', href: '#' },
    ],
  },
  {
    heading: 'Kontak',
    links: [
      { label: 'hello@nalaria.id', href: 'mailto:hello@nalaria.id' },
      { label: '+62 21 XXXX XXXX', href: '#' },
      { label: 'Jakarta, Indonesia', href: '#' },
    ],
  },
];
