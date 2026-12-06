// status: 'published' | 'under-review' | 'in-preparation' | 'completed'
// venue: conference / journal / "Thesis: <university>". place: shown under the venue. date: shown on the right.
export const publications = [
  {
    title: 'Commuting Pattern and Challenges Among Students in Dhaka City: An Analysis for Sustainable Urban Mobility',
    kind: 'Conference paper · First author',
    venue: "The 7th International Conference on Mathematical Application in Engineering (ICMAE '25)",
    place: 'International Islamic University Malaysia, Kuala Lumpur, Malaysia',
    date: '26th – 27th August 2025',
    status: 'published',
    researchgate: '', // TODO: ResearchGate URL (shows the ResearchGate icon)
    link: '', // publisher / DOI link if available
  },
  {
    title:
      'Domain-Invariant and Explainable Deep Learning for Equitable and Generalizable Skin Lesion Malignancy Classification Across Diverse Skin Tones',
    kind: 'B.Sc. thesis',
    venue: 'Thesis: American International University-Bangladesh',
    place: 'Dhaka, Bangladesh',
    date: 'October 2026',
    status: 'completed',
    researchgate: '',
    link: '',
  },
] as const;
