export type MediaItem = {
  title: string;
  year: string;
  medium: 'photo' | 'video';
  location: string;
  image: string;
  href?: string;
  note?: string;
};

export const media: MediaItem[] = [
  {
    title: 'Morning Window',
    year: '2026',
    medium: 'photo',
    location: 'Los Angeles',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1600&q=80',
    note: 'Light, concrete, silence.'
  },
  {
    title: 'Blue Hour',
    year: '2025',
    medium: 'video',
    location: 'Tokyo',
    image:
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1600&q=80',
    href: 'https://www.youtube.com/'
  },
  {
    title: 'Still Life',
    year: '2025',
    medium: 'photo',
    location: 'New York',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80'
  },
  {
    title: 'After Rain',
    year: '2024',
    medium: 'photo',
    location: 'Seoul',
    image:
      'https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=1600&q=80'
  }
];
