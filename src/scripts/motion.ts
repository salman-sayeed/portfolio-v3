// Page motion with GSAP. Runs only when <html> has the "motion" class
// (set in BaseLayout's <head>: JS on and prefers-reduced-motion off).
//
//   [data-hero-line]  name lines, slide up from behind their overflow-hidden wrapper
//   [data-hero-fade]  hero text/buttons/status card, fade + rise after the name
//   [data-hero-photo] hero image, scale 1.06 → 1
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

  if (lines.length || fades.length || photo) {
    const tl = gsap.timeline({ defaults: { ease } });
    tl.to(lines, { yPercent: 0, duration: 0.6, stagger: 0.1 }, 0)
      .to(fades, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, clearProps: 'transform' }, 0.2); // last fade ends at 0.85s
    if (photo) tl.to(photo, { scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'transform' }, 0);
  }
}
