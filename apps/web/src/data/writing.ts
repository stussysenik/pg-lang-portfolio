export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: 'on-minimal-interfaces',
    title: 'On Minimal Interfaces',
    date: '2026-05-10',
    excerpt: 'Reduction is not absence. It is a decision about what deserves to remain.',
    tags: ['design', 'interfaces'],
    body: [
      'A minimal interface is not a blank one. It is an interface where every remaining element carries weight.',
      'The practical test is simple: when something is removed, does the work become clearer or merely quieter? Only the first outcome is useful.',
      'Good defaults, clear language, and honest structure remove more noise than decoration ever can.'
    ]
  },
  {
    slug: 'notes-on-portfolios',
    title: 'Notes on Portfolios',
    date: '2026-04-02',
    excerpt: 'A portfolio should read like an index, not a pitch deck.',
    tags: ['career', 'craft'],
    body: [
      'The best portfolio pages make it easy to understand what was made, why it matters, and where to look next.',
      'Dates, titles, and context often communicate more than long case-study theater.',
      'Keep the evidence close to the work.'
    ]
  }
];
