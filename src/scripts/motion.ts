// Page motion with GSAP. Runs only when <html> has the "motion" class
// (set in BaseLayout's <head>: JS on and prefers-reduced-motion off).
//
//   [data-hero-line]  name lines, slide up from behind their overflow-hidden wrapper
//   [data-hero-fade]  hero text/buttons/status card, fade + rise after the name
//   [data-hero-photo] hero image, scale 1.06 → 1
//   [data-reveal]     fades + rises 14px once when it scrolls into view (staggered per batch)
//   [data-wipe]       clip-path wipe left → right once when it scrolls into view
import { gsap } from 'gsap';

const root = document.documentElement;

if (root.classList.contains('motion')) {
  const ease = 'power3.out';

  // ---------- Hero: ≤ 900ms in total ----------
  const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
  const fades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');
  const photo = document.querySelector<HTMLElement>('[data-hero-photo] img');

  // Hand the hidden states over from CSS to inline styles. Drop the CSS ones first
  // (same task, so nothing paints in between): GSAP would otherwise read the CSS
  // translate as an extra offset and keep it after the tween.
  root.classList.add('motion-ready');
  gsap.set(lines, { yPercent: 110 });
  gsap.set(fades, { opacity: 0, y: 12 });
  if (photo) gsap.set(photo, { scale: 1.06 });

  // ---------- Scroll reveals ----------
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal], .case-study .cs-section');
  const wipes = gsap.utils.toArray<HTMLElement>('[data-wipe]');
  gsap.set(reveals, { opacity: 0, y: 14 });
  gsap.set(wipes, { clipPath: 'inset(0 100% 0 0)' });

  if (lines.length || fades.length || photo) {
    const tl = gsap.timeline({ defaults: { ease } });
    tl.to(lines, { yPercent: 0, duration: 0.6, stagger: 0.1 }, 0)
      .to(fades, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, clearProps: 'transform' }, 0.2); // last fade ends at 0.85s
    if (photo) tl.to(photo, { scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'transform' }, 0);
  }

  const reveal = (els: HTMLElement[]) => {
    const fadeIn = els.filter((el) => !el.hasAttribute('data-wipe'));
    const wipeIn = els.filter((el) => el.hasAttribute('data-wipe'));
    // clearProps: hand transform back to CSS so hover lifts work afterwards
    if (fadeIn.length)
      gsap.to(fadeIn, { opacity: 1, y: 0, duration: 0.6, ease, stagger: 0.08, clearProps: 'transform,opacity' });
    if (wipeIn.length)
      gsap.to(wipeIn, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.inOut', stagger: 0.08, clearProps: 'clipPath' });
  };

  const targets = [...reveals, ...wipes];
  // Anything already scrolled past (e.g. reloading mid-page) shows straight away
  const above = targets.filter((el) => el.getBoundingClientRect().bottom < 0);
  gsap.set(above, { clearProps: 'all' });

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      if (!entering.length) return;
      entering.forEach((el) => observer.unobserve(el)); // once only, never on scroll up
      // Keep DOM order so the stagger reads top-to-bottom, left-to-right
      entering.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      reveal(entering);
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.filter((el) => !above.includes(el)).forEach((el) => observer.observe(el));
}
