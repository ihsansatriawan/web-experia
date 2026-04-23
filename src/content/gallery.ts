export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
}

export const gallery: GalleryItem[] = [
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80&fit=crop',
    alt: 'Eksplorasi sains',
    caption: 'Eksplorasi Kimia Dasar',
    wide: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80&fit=crop',
    alt: 'Proyek STEM',
    caption: 'Proyek STEM Bersama',
  },
  {
    src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80&fit=crop',
    alt: 'Eksplorasi alam',
    caption: 'Eksplorasi Alam',
  },
  {
    src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80&fit=crop',
    alt: 'Presentasi',
    caption: 'Presentasi Mini Ilmuwan',
  },
  {
    src: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=900&q=80&fit=crop',
    alt: 'Kolaborasi tim',
    caption: 'Kolaborasi Tim Eksplorasi',
    wide: true,
  },
];
