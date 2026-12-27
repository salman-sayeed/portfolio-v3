// Newest first.
// start / end: 'YYYY-MM'. end: null means you still work there: the entry gets a red dot and a "Now" badge.
//   The period ("Sep 2026 – Dec 2026 · 4 mo") is worked out from these.
// website: company site (shows a round globe link next to the company name); '' hides it.
// address: shown under the period; addressLink (optional) makes it a map link.
// tags: skills used in this job, shown as small pills.
type Job = {
  role: string;
  company: string;
  website: string;
  start: string;
  end: string | null;
  address?: string;
  addressLink?: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: "Full-Stack Developer Intern",
    company: "Solution Cat Ltd.",
    website: "", // TODO: company website URL
    start: "2026-09",
    end: "2026-12",
    address: "Panthapath, Dhaka 1215",
    addressLink: "https://maps.google.com/?q=Solution+Cat+Limited+Dhaka",
    points: [
      // TODO: rewrite these in your own words
      "Handled client web applications in PHP and Node.js.",
      "Built and maintained client sites in WordPress and Framer.",
      "Rebuilt the company's old website in Astro and TypeScript.",
    ],
    tags: [
      "TypeScript",
      "JavaScript",
      "PHP",
      "Node.js",
      "WordPress",
      "Framer",
      "Astro",
    ],
  },
];
