export type AcademicItem = {
  title: string;
  venue: string;
  year: string;
  summary: string;
  href?: string;
  type: 'paper' | 'talk' | 'course' | 'note';
};

export const academic: AcademicItem[] = [
  {
    type: 'paper',
    title: 'Interfaces as Editorial Systems',
    venue: 'Independent study',
    year: '2026',
    summary: 'A short paper on layout, hierarchy, and calm software.'
  },
  {
    type: 'talk',
    title: 'The Small Website',
    venue: 'Community lecture',
    year: '2025',
    summary: 'Why personal sites work better when they are easy to maintain.'
  },
  {
    type: 'course',
    title: 'Designing in Public',
    venue: 'Workshop',
    year: '2024',
    summary: 'A practical workshop on shipping small, legible web projects.'
  }
];
