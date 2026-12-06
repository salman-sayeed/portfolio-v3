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

---

# Revision 1 (Salman's review, 6 Dec). These override anything above that conflicts.

## Content & layout fixes
- Hero photo credit: smaller (11–12px mono) and dimmer (muted at ~60% opacity).
- Project links (homepage cards and /work): "Read case study →" stays a text link; Live and GitHub become
  round 40px icon buttons (border, muted icon) to its right, only those that exist. Hover: icon and border
  take the brand/accent colour (GitHub = text colour, Live = accent red). `aria-label` on each.
- "View all work →" is centred under the cards.
- Every homepage section (Experience, Skills, Education & Research, About, Contact): heading on top,
  content BELOW it, full width. No heading-left/content-right split anymore.
- Experience entry: job title (large) → company name → period → address.
  If the company has a website, a 36px round globe-icon link next to the company name. Data in experience.ts
  (`website`, `address`, `addressLink` fields). No position type (dropped by Salman). Layout: see Revision 2 D.
- Education: vertical timeline (line on the left, a dot per entry, newest at top). SSC grade is 4.17/5.
- Publications: full venue name. Under each, round icon links: ResearchGate (if `researchgate`) and a
  link icon for the publisher/DOI (if `link`). Brand colour on hover. No "target journal" text.
- About: one card like Salman's v2 "whoami" card, restyled to v3 (no `//` or WHOAMI/UID terminal labels):
  portrait with a red diagonal band behind it, then rows: Location (Dhaka, Bangladesh + coordinates),
  Local time (live, with seconds). No Focus row (dropped by Salman). Beside or under it: the about text, then 3–4 stat boxes that
  count up from 0 once when visible. Stats live in about.ts; numbers must be real (Salman supplies them).
- Contact: a grid of info cards (Email with copy button, LinkedIn, GitHub, Resume), each with an icon,
  label, value and an arrow; whole card is the link; subtle static tint on hover (no cursor spotlight).
- Footer: logo + "salman sayeed." wordmark (as navbar), Quick links (Work, Experience, Skills, Education,
  About, Contact), round social icons (brand colour on hover), a Back-to-top button.
  "© 2026 Salman Sayeed". No email, no location.

## Icons
- Use the `simple-icons` package (SVG path + official hex) via one `BrandIcon.astro` component.
  If a brand is missing from simple-icons (e.g. LinkedIn, AWS), add its official SVG to src/assets/icons.
- Hover colour rule: use the brand hex, BUT if the brand colour is too dark to read on #0E0E0C
  (contrast < 3:1, e.g. Next.js, Express, GitHub, Vercel), use #EDEBE6 instead.
- Skills: grid of icon tiles (icon ~32px, name below in small text). Idle = muted grey icon;
  hover = brand colour + tile border lights up.

## Text-roll: limit it
Only on: navbar links, buttons (See my work, Resume, mobile Menu) and footer quick links.
Everywhere else (cards, socials, case-study links, contact) use colour/underline hovers instead.

## Signature motion ("long exposure Dhaka"): one idea per section, never two
1. Hero: name letters rise in with a slight blur-to-sharp. (Light trails on the photo: built, then
   DROPPED by Salman. Do not add them back.)
2. Live clock (hero status card + About card): HH:MM:SS where each changed digit rolls up (same roll motion).
3. ~~Site-wide film grain~~: DROPPED by Salman (made him dizzy). Do not add it.
4. Selected work: sticky stacking cards. Each card pins below the navbar; the next slides up over it while the
   previous scales to ~0.94 and dims. Desktop only; on phones a normal list.
5. Section headings: mask reveal (text slides up from behind its own line), once.
6. Education timeline: the line draws itself as you scroll (scrubbed), each dot fills red when reached.
7. Skills tiles: slight magnetic pull toward the cursor (max 6px) + brand colour.
8. About stats: count up from 0 once (the only count-up on the site).
9. Footer: curtain reveal. The footer sits fixed behind the page; as you reach the end the page lifts away
   and a giant full-width "SALMAN SAYEED" wordmark slides up letter by letter.
10. ~~Card spotlight~~: built, then DROPPED by Salman. Do not add it.
All: GPU-friendly (transform/opacity), no layout thrash, reduced-motion fallback, nothing blocks reading.

---

# Revision 2 (6 Dec night). Overrides anything above that conflicts.

## A. Scale for big screens (do this first)
- Fluid root size in global.css: `html { font-size: clamp(16px, calc(10px + 0.46875vw), 20px); }`
  (16px at 1280 wide, ~19px at 1920). Everything in rem scales with it. Never set text in px.
- One container everywhere: `max-width: 1600px; padding-inline: clamp(1.25rem, 5vw, 6rem)`. Replace every
  max-w-6xl / max-w-5xl section wrapper with it. Long text (paragraphs) keeps its own max-width ~65ch.
- Hero fills the screen: `min-height: calc(100svh - var(--nav-h))`, content vertically centred.
- Hero name: `clamp(4.5rem, 10vw, 9.5rem)` (Salman capped it at 9.5rem), no wrapping.
  Section headings: `clamp(2.75rem, 6vw, 6.5rem)`.
  Body: 1.125rem. Hero photo column grows with the screen (about 38% of the container width).

## B. Hero colour reveal: DROPPED
- The cursor colour reveal on the hero photo was built, then DROPPED by Salman ("stacked photo looks bad").
  The hero photo stays black-and-white only. Do not add it back.
- (Also removed by Salman: no Bangla name, no photo bands, no scrolling text band.)

## C. Project media
- Project cards show the real screenshot plain (cover image, no frame). Laptop and browser-extension
  frames were built, then DROPPED by Salman. Do not add device frames. One component: ProjectMedia.astro.
- Hover video is undecided: do NOT build it unless Salman asks.
- No grey placeholder boxes may ship. A project without media shows a big typographic cover
  (project name huge, cropped) instead.

## D. Variety, not boxes everywhere
- Not every section is a bordered card grid. Experience and Education = open layout with big type.
  Keep bordered cards only for projects, skills tiles and contact.
- Experience: title, company and points on the left; period and map-linked address on the right; each job
  indented a little from the heading. Education: extra space between degrees, open publications (no boxes).
  About: profile card stays (Revision 1); stats are open numbers with a hairline, no boxes.
- Spacing: sections are well separated (pb-32 / md:pb-40) with room between heading and content.
- DROPPED by Salman: sand-coloured heading words (headings stay one colour) and red animated dividers
  (dividers stay the thin grey line). Do not add them.
