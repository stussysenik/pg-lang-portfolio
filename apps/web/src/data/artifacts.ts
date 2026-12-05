export type Artifact = {
  slug: string;
  title: string;
  year: string;
  type: string;
  summary: string;
  link?: string;
};

export const artifacts: Artifact[] = [
  {
    slug: 'pg-lang-site',
    title: 'pg-lang.com',
    year: '2026',
    type: 'Website',
    summary: 'A minimal studio index with a date-led feed.',
    link: 'https://pg-lang.com/'
  },
  {
    slug: 'portfolio-template',
    title: 'Portfolio Template',
    year: '2026',
    type: 'Template',
    summary: 'This Astro and React monorepo starter, kept intentionally small.'
  },
  {
    slug: 'archive-system',
    title: 'Archive System',
    year: '2025',
    type: 'System',
    summary: 'A naming and filing system for work, references, and releases.'
  }
];
