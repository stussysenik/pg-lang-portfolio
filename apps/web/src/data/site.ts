export const site = {
  name: 'pg-lang',
  title: 'pgLang',
  description: 'A minimalist one-page portfolio template inspired by the editorial clarity of pg-lang.com.',
  url: 'https://pg-lang.com',
  email: 'hello@pg-lang.com',
  location: 'Los Angeles / Worldwide',
  intro: 'Language for ideas, systems, and artifacts.',
  sub: 'A one-page portfolio and studio archive. Edit the content in data files and keep the structure quiet.',
  nav: [
    { label: 'Index', href: '#index', key: 'index' },
    { label: 'Labs', href: '#labs', key: 'labs' },
    { label: 'Artifacts', href: '#artifacts', key: 'artifacts' },
    { label: 'Writing', href: '#writing', key: 'writing' },
    { label: 'Academic', href: '#academic', key: 'academic' },
    { label: 'Photo/Video', href: '#media', key: 'media' },
    { label: 'CV', href: '#cv', key: 'cv' }
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Email', href: 'mailto:hello@pg-lang.com' }
  ]
} as const;

export type NavKey = (typeof site.nav)[number]['key'];
