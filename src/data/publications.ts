// status: 'published' | 'under-review' | 'in-preparation'
export const publications = [
  {
    title: 'Commuting Pattern and Challenges Among Students in Dhaka City: An Analysis for Sustainable Urban Mobility',
    kind: 'Conference paper · First author',
    venue: "ICMAE'25 · Kuala Lumpur · August 2025",
    status: 'published',
    link: '', // TODO: ResearchGate URL
  },
  {
    title: 'Fairness in skin-lesion classification across skin tones', // TODO: real working title
    kind: 'Journal paper',
    venue: 'From my B.Sc. thesis · target: Q1 journal',
    status: 'in-preparation',
    link: '',
  },
] as const;
