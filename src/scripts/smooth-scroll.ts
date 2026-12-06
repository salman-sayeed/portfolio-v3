// Lenis smooth scrolling. Off under prefers-reduced-motion (native scrolling stays).
import Lenis from 'lenis';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const navHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) * 16;

  const lenis = new Lenis({
    autoRaf: true,
    // Same-page anchor links (/#work, #top, …) scroll smoothly and land below the sticky navbar
    anchors: { offset: -(navHeight() + 16) },
  });

  // Arriving from another page with a hash (e.g. /work → /#skills): land below the navbar too
  if (location.hash) {
    const target = document.querySelector(decodeURIComponent(location.hash));
    if (target) lenis.scrollTo(target as HTMLElement, { offset: -(navHeight() + 16), immediate: true });
  }
}
