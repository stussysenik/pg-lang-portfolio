export type Lab = {
  slug: string;
  title: string;
  year: string;
  status: 'active' | 'archive' | 'draft';
  summary: string;
  tags: string[];
  href?: string;
};

export const labs: Lab[] = [
  {
    slug: 'signal-study',
    title: 'Signal Study',
    year: '2026',
    status: 'active',
    summary: 'Small interface experiments for motion, type, and response.',
    tags: ['ui', 'motion', 'react']
  },
  {
    slug: 'local-first-notes',
    title: 'Local-First Notes',
    year: '2026',
    status: 'draft',
    summary: 'A plain notes tool that keeps state close to the user.',
    tags: ['local-first', 'tools']
  },
  {
    slug: 'image-ratio',
    title: 'Image Ratio',
    year: '2025',
    status: 'archive',
    summary: 'A study in cropping, rhythm, and photographic sequencing.',
    tags: ['photo', 'layout']
  }
];
