# Portfolio v3 — salmansayeed.dev

Personal portfolio for Salman Sayeed, full-stack developer in Dhaka, Bangladesh.
Goal: a hiring manager should think "this person is a professional engineer" within 10 seconds.
Also follow AGENTS.md (dev server in background mode, Astro docs links).

## Stack (do not add dependencies without asking)
- Astro 7 (static output) + Tailwind CSS v4 via `@tailwindcss/vite` (already set up)
- Content Collections: `src/content.config.ts`, glob loader, `z` from `astro/zod` (zod v4)
- GSAP + ScrollTrigger only where a section needs it; plain CSS transitions otherwise
- Lenis for smooth scroll (off when `prefers-reduced-motion: reduce`)
- Astro View Transitions between pages (project card screenshot → case-study cover)
- Deploy: Vercel

## Content structure (Salman edits these; never hard-code content in components)
- `src/data/site.ts`: name, role, tagline, availability, email, socials, resume path
- `src/data/experience.ts`, `skills.ts`, `education.ts`, `publications.ts`
- `src/content/work/<slug>.md`: one file per project; body = case study
- `src/assets/work/<slug>/`: that project's images (cover.webp + screenshots)
- `src/assets/hero/`: Dhaka street photo · `src/assets/about/`: portrait
- `public/`: logo (also the favicon), Salman_Sayeed_Resume.pdf
- Homepage shows `featured && !draft` sorted by `order`; `/work` lists all non-draft.
- Lines containing `TODO` are for Salman to write. Never fill them in yourself; render them as-is.

## Pages and section order
- `/`: Hero → Work → Experience → Skills → Education & Research → About → Contact
- `/work`: all projects with filter tabs: All · Web Apps · DevOps & Cloud · AI/ML & Automation · Networking.
  Tabs come from the `categories` field; a tab with no projects is hidden. Compact card grid
  (2 columns desktop, 1 on phones). Without JS every project shows; JS filters in place and
  keeps the tab in the URL (`/work?tab=devops`) so it can be shared. Homepage Work section ends
  with a "View all work →" link to `/work`.
- `/work/[slug]`: case study (Overview, The problem, What I built, Hard parts, Results, What I'd do next)
- Sticky navbar: logo, Work, Experience, Skills, Education, About, Contact + Resume button.
  Smooth-scrolls to sections (Lenis), highlights the current section, collapses to a menu on phones.
- Nav hover = "text roll": two stacked copies of the label in an overflow-hidden box; on hover both
  slide up 100% (220ms, ease-in-out) so the second copy (accent red) rolls in. Pure CSS,
  second copy `aria-hidden="true"`, no movement under reduced motion.

## Locked specs (match these exactly; they came from reviewing the mockup)
- Mockup canvas: https://claude.ai/artifact/7SZo5b5mbqcVaE2YGoa14H (build from it, not from Tailwind defaults)
- Browser tab title: `SALMAN SAYEED` (default in BaseLayout); case-study pages may append their own title.
- Navbar: height 4.5rem (`--nav-h`); logo `/logo.png` at 40px; wordmark "salman sayeed" lowercase,
  text-xl, bold, tight tracking, with a red (`text-accent`) full stop.
- Nav links: 15px, bold, muted; current section = text-text + 1px red underline that scales in from the left.
- Buttons: `rounded-lg` (8px), never `rounded-full`.
- Text-roll duration: 220ms (`.roll > span` in global.css).

## Design tokens (defined in `src/styles/global.css` @theme; use the Tailwind classes, no raw hex)
Warm monochrome base, one primary accent, one secondary accent, plus the green status dot. No other colours, no gradients.
bg #0E0E0C · surface #171715 · border #2A2A27 · text #EDEBE6 · muted #8A8780
accent #E5484D (signal red: primary CTA, link hover, focus ring, "In progress"; max 1–2 per screen, never body text)
accent-2 #D4B483 (sand: tags, small labels, "Completed" badge)
available #4CC38A (green: only the "Available" status dot in the hero card)
Type badges (Client / Own product / Open-source / Personal) are neutral: border + muted text.
Fonts: Satoshi (self-hosted from Fontshare, woff2 in `src/assets/fonts`) for everything;
JetBrains Mono only for small metadata (dates, clock, tags). No mono section titles, no `01 //` labels, no fake terminal UI.

## Hero (keep from v2, improved)
- Black-and-white Dhaka street photo with the red traffic light kept in colour, photo credit under it.
- Status card: "Available" (green dot, text from `site.statusText`) + live Dhaka local time.
- One role line, taken from `site.role` in `src/data/site.ts`. No typewriter.
- Hero content must be visible without JavaScript; animation only enhances it.

## Motion rules
- Hero: name reveals line by line (mask slide-up), then role and buttons fade in; photo eases from 1.06 to 1 scale. ≤ 900ms total.
- Section/card reveals run once, 12–16px travel, short stagger. Never re-animate on scroll up.
- Project cards: screenshot clip-path wipe on enter; hover = small lift + image scale 1.03.
- Signature moment: hovering "Available" makes the traffic light glow.
- Banned: typewriter text, count-up stats, cursor followers, parallax everywhere, scroll-jacking.
- Every animation has a `prefers-reduced-motion` fallback.

## Content rules
- Copy is written by Salman. Don't rewrite it into marketing language. Fix typos only.
- No agency phrasing ("create something extraordinary", "your vision", "let's build your project").

## Quality bar
- Mobile-first; check 375px, 768px, 1440px.
- Lighthouse ≥ 95 in all four categories.
- Images via `astro:assets` (`<Image>` / `<Picture>`) with correct sizes; hero image eager + high priority.
- Semantic HTML, visible focus states, alt text on every image, skip-to-content link.

## Working style
- Build one section at a time. Show the plan before writing code for a section.
- Small commits with clear messages.
- Explain any non-obvious decision in one line so Salman understands it.

## Build order
1. Base layout, fonts, tokens, navbar with logo + text-roll hover, footer
2. Hero
3. Work section + project card (from the collection)
4. `/work/[slug]` case-study page
5. Experience, Skills, Education & Research, About, Contact
6. Motion pass (GSAP, Lenis, View Transitions)
7. Polish: responsive check, Lighthouse, reduced motion, SEO meta + OG image
