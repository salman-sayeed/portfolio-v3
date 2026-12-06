// About section on the homepage: a two-tone headline (first line white, second grey), then the paragraphs.
export const about = {
  headline: ['Reliability is a feature.', 'I build it in.'],
  paragraphs: [
    "I'm a software engineer driven by a passion for turning ideas into clean, intuitive digital experiences. I like building things, but I've always been curious about what happens once they leave my laptop. I enjoy the problem-solving involved in getting a system running properly just as much as writing the application itself.",
    'My focus now is to get better at both sides: building the software and understanding how to run it reliably.',
  ],
  portraitAlt: 'Portrait of Salman Sayeed.',
  coordinates: '23.8103° N, 90.4125° E', // Dhaka
  // 3–4 stat boxes under the about text. Numbers must be real.
  // value: the number (it will count up from 0 once, in the motion pass); suffix: optional, e.g. '+'.
  stats: [
    { value: 10, suffix: '+', label: 'Projects Shipped' },
    { value: 20, suffix: '+', label: 'Technologies & Tools' },
    { value: 2, suffix: '+', label: 'Years of Experience' },
  ] as { value: number | string; suffix?: string; label: string }[],
};
