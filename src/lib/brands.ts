// Brand icons for BrandIcon.astro. Build-time only: nothing here ships as JavaScript.
//
// Most icons come from simple-icons (path + official hex). Two brands are missing there:
//   - LinkedIn: src/assets/icons/linkedin.png, the white "in" bug from brand.linkedin.com/downloads
//     (in-logo.zip, PNG only), used as a CSS mask so it can take any colour. Hex sampled
//     from LinkedIn's own colour file (LI-In-Bug.png).
//   - AWS: src/assets/icons/aws.svg, the "aws" smile logo path from AWS's architecture icon
//     package (aws.amazon.com/architecture/icons, AWS-Cloud-logo_32). Hex = AWS orange.
import {
  siGithub, siResearchgate, siInstagram, siWhatsapp, siFacebook,
  siAstro, siReact, siNextdotjs, siSvelte, siTailwindcss, siGsap,
  siNodedotjs, siExpress, siPhp, siPostgresql, siMongodb, siMysql, siSqlite,
  siCloudflare, siCloudflareworkers, siDocker, siNginx, siGithubactions, siLinux,
  siTypescript, siJavascript, siPython, siGit, siWordpress, siFramer,
  type SimpleIcon,
} from 'simple-icons';
import awsSvg from '../assets/icons/aws.svg?raw';
import linkedinPng from '../assets/icons/linkedin.png';

type Brand = {
  title: string;
  hex: string; // official colour, without '#'
  viewBox?: string;
  path?: string; // SVG path, drawn with currentColor
  mask?: string; // image URL used as a CSS mask instead of a path
};

const fromSimple = (i: SimpleIcon): Brand => ({ title: i.title, hex: i.hex, viewBox: '0 0 24 24', path: i.path });

const awsViewBox = awsSvg.match(/viewBox="([^"]+)"/)![1];
const awsPath = awsSvg.match(/ d="([^"]+)"/)![1];

export const brands = {
  github: fromSimple(siGithub),
  linkedin: { title: 'LinkedIn', hex: '2867B2', mask: linkedinPng.src },
  researchgate: fromSimple(siResearchgate),
  instagram: fromSimple(siInstagram),
  whatsapp: fromSimple(siWhatsapp),
  facebook: fromSimple(siFacebook),
  astro: fromSimple(siAstro),
  react: fromSimple(siReact),
  nextdotjs: fromSimple(siNextdotjs),
  svelte: fromSimple(siSvelte),
  tailwindcss: fromSimple(siTailwindcss),
  gsap: fromSimple(siGsap),
  nodedotjs: fromSimple(siNodedotjs),
  express: fromSimple(siExpress),
  php: fromSimple(siPhp),
  postgresql: fromSimple(siPostgresql),
  mongodb: fromSimple(siMongodb),
  mysql: fromSimple(siMysql),
  sqlite: fromSimple(siSqlite),
  cloudflare: fromSimple(siCloudflare),
  cloudflareworkers: fromSimple(siCloudflareworkers),
  aws: { title: 'AWS', hex: 'FF9900', viewBox: awsViewBox, path: awsPath },
  docker: fromSimple(siDocker),
  nginx: fromSimple(siNginx),
  githubactions: fromSimple(siGithubactions),
  linux: fromSimple(siLinux),
  typescript: fromSimple(siTypescript),
  javascript: fromSimple(siJavascript),
  python: fromSimple(siPython),
  git: fromSimple(siGit),
  wordpress: fromSimple(siWordpress),
  framer: fromSimple(siFramer),
} satisfies Record<string, Brand>;

export type BrandKey = keyof typeof brands;

// WCAG relative luminance / contrast
const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const BG = '0E0E0C'; // same as --color-bg in global.css
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Hover colour for a brand: its own hex, or the text colour if that is too dark to read on the bg (< 3:1). */
export const brandHover = (key: BrandKey) => {
  const { hex } = brands[key];
  return contrast(hex, BG) >= 3 ? `#${hex}` : 'var(--color-text)';
};
