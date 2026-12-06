// status: 'published' | 'under-review' | 'in-preparation'
export const publications = [
  {
    title: 'Commuting Pattern and Challenges Among Students in Dhaka City: An Analysis for Sustainable Urban Mobility',
    kind: 'Conference paper · First author',
    venue: "TODO: full conference name (ICMAE'25), Kuala Lumpur, August 2025",
    status: 'published',
    researchgate: '', // TODO: ResearchGate URL (shows the ResearchGate icon)
    link: '', // publisher / DOI link if available
  },
  {
    title: 'Fairness in skin-lesion classification across skin tones', // TODO: real working title
    kind: 'Journal paper',
    venue: 'Based on my B.Sc. thesis',
    status: 'in-preparation',
    researchgate: '',
    link: '',
  },
] as const;
