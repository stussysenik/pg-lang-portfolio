export const cv = {
  name: 'Your Name',
  role: 'Designer / Developer',
  summary:
    'A short bio lives here. Keep it factual: what you make, what you care about, and where you are based.',
  experience: [
    {
      period: '2024 — Present',
      title: 'Independent Studio',
      place: 'Remote',
      detail: 'Designing and building small web products, identities, and archives.'
    },
    {
      period: '2022 — 2024',
      title: 'Product Designer',
      place: 'Company Name',
      detail: 'Worked across interface design, systems, and front-end delivery.'
    }
  ],
  education: [
    {
      period: '2018 — 2022',
      title: 'B.A. / B.S. Program',
      place: 'University Name',
      detail: 'Replace with your real academic background.'
    }
  ],
  skills: ['Art Direction', 'Astro', 'React', 'TypeScript', 'Research', 'Writing'],
  contact: [
    { label: 'Email', value: 'hello@pg-lang.com', href: 'mailto:hello@pg-lang.com' },
    { label: 'GitHub', value: 'github.com/yourname', href: 'https://github.com/' },
    { label: 'Location', value: 'Los Angeles, CA' }
  ]
} as const;
