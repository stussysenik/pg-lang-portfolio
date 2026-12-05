export type FeedItem = {
  date: string;
  title: string;
  href?: string;
  note?: string;
  kind?: 'link' | 'note' | 'image';
  image?: string;
};

export const feed: FeedItem[] = [
  {
    date: '26-03-05',
    title: 'Good Flirts.',
    href: 'https://youtu.be/N8bI6FYLqgc',
    kind: 'link'
  },
  {
    date: '26-02-23',
    title: 'Birds & the Bees.',
    href: 'https://youtu.be/8sAVQWKgMjg',
    kind: 'link'
  },
  {
    date: '26-02-20',
    title: 'Ca$ino.',
    href: 'https://babykeem.lnk.to/casino',
    kind: 'link'
  },
  {
    date: '25-07-31',
    title: 'Project 3 Agency',
    note: 'A note on structure, service, and building in public.',
    kind: 'note'
  },
  {
    date: '25-05-29',
    title: 'A study in restraint.',
    note: 'The interface should disappear when the work is good.',
    kind: 'note'
  }
];
