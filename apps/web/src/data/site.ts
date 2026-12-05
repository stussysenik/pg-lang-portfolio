export const site = {
  name: 'pg-lang',
  title: 'pgLang',
  description: 'A minimalist portfolio / studio template inspired by pg-lang.com.',
  url: 'https://pg-lang.com',
  email: 'hello@pg-lang.com',
  location: 'Los Angeles / Worldwide',
  intro:
    'An at-service company. Language for ideas, systems, and artifacts.',
  nav: [
    { label: 'Index', href: '/', key: 'index' },
    { label: 'Labs', href: '/labs', key: 'labs' },
    { label: 'Artifacts', href: '/artifacts', key: 'artifacts' },
    { label: 'Writing', href: '/writing', key: 'writing' },
    { label: 'Academic', href: '/academic', key: 'academic' },
    { label: 'Photo/Video', href: '/photo/video', key: 'media' },
    { label: 'CV', href: '/cv', key: 'cv' }
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Email', href: 'mailto:hello@pg-lang.com' }
  ]
} as const;

export type NavKey = (typeof site.nav)[number]['key'];
