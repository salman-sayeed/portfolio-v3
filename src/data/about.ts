// About section on the homepage. The first paragraph shows in full white, the rest muted.
export const about = {
  paragraphs: [
    "I like building things, but I've always been curious about what happens once they leave my laptop.",
    "TODO: 2–3 sentences in your own words: what you're good at, what you want to work on next.",
  ],
  portraitAlt: 'Portrait of Salman Sayeed.',
  coordinates: '23.8103° N, 90.4125° E', // Dhaka
  focus: 'TODO: one line on what you focus on (e.g. full-stack web apps and the infrastructure they run on)',
  // 3–4 stat boxes under the about text. Numbers must be real.
  // value: the number (it will count up from 0 once, in the motion pass); suffix: optional, e.g. '+'.
  stats: [
    { value: 'TODO', suffix: '', label: 'TODO: what this number counts' },
    { value: 'TODO', suffix: '', label: 'TODO: what this number counts' },
    { value: 'TODO', suffix: '', label: 'TODO: what this number counts' },
  ] as { value: number | string; suffix?: string; label: string }[],
};
