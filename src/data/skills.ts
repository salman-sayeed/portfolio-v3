import type { BrandKey } from '../lib/brands';

// Only list tools you've used in a real project.
// icon: a brand key from src/lib/brands.ts; leave it out for a generic { } icon (e.g. REST APIs).
type Skill = { name: string; icon?: BrandKey };

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: 'Frontend',
    items: [
      { name: 'Astro', icon: 'astro' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Svelte', icon: 'svelte' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'GSAP', icon: 'gsap' },
    ],
  },
  {
    group: 'Backend & Data',
    items: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express', icon: 'express' },
      { name: 'PHP', icon: 'php' },
      { name: 'REST APIs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite (D1)', icon: 'sqlite' },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'Cloudflare Workers', icon: 'cloudflareworkers' },
      { name: 'D1', icon: 'cloudflare' },
      { name: 'R2', icon: 'cloudflare' },
      { name: 'AWS (EC2, VPC)', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Linux', icon: 'linux' },
    ],
  },
  {
    group: 'Languages & Tools',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Git', icon: 'git' },
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'Framer', icon: 'framer' },
    ],
  },
];
