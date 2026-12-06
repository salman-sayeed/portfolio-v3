// Page motion with GSAP. Runs only when <html> has the "motion" class
// (set in BaseLayout's <head>: JS on and prefers-reduced-motion off).
//
//   [data-hero-char]  name letters, rise from behind their line's mask, blur → sharp
//   [data-hero-fade]  hero text/buttons/status card, fade + rise after the name
//   [data-hero-photo] hero image, scale 1.06 → 1
//   [data-heading-line] section headings, slide up from behind their own line, once
//   [data-stack]      Selected work: sticky stacking cards (desktop only)
//   [data-timeline]   Education: line draws with scroll (scrubbed), dots fill red and entries appear when reached
//   [data-magnetic]   Skills tiles lean up to 6px toward the cursor (mouse only)
//   [data-count]      About stats count up from 0 once when visible (the only count-up)
//   [data-footer]     footer curtain: fixed behind the page, revealed at the end; wordmark letters slide up
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Calls `reach(el, onScreen)` once per element when its top reaches 90% of the viewport.
 * A scroll check rather than an IntersectionObserver: a jump straight past an element
 * (nav link, back button) never "intersects" it, so it would stay in its hidden state.
 * onScreen is false when the element was skipped (already above the viewport): show it instantly.
 */
function onceReached<T extends Element>(elements: T[], reach: (el: T, onScreen: boolean) => void) {
  let pending = elements;
  let queued = false;
  const check = () => {
    queued = false;
    const line = window.innerHeight * 0.9;
    pending = pending.filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.top > line) return true;
      reach(el, r.bottom > 0);
      return false;
    });
    if (!pending.length) window.removeEventListener('scroll', onScroll);
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(check);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  check();
}

const root = document.documentElement;

if (root.classList.contains('motion')) {
  const ease = 'power3.out';

  // ---------- Hero: ≤ 900ms in total ----------
  const chars = gsap.utils.toArray<HTMLElement>('[data-hero-char]');
  const fades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');
  const photo = document.querySelector<HTMLElement>('[data-hero-photo] img');

  // Hand the hidden states over from CSS to inline styles. Drop the CSS ones first
  // (same task, so nothing paints in between): GSAP would otherwise read the CSS
  // translate as an extra offset and keep it after the tween.
  root.classList.add('motion-ready');
  gsap.set(chars, { yPercent: 110, filter: 'blur(8px)' });
  gsap.set(fades, { opacity: 0, y: 12 });
  if (photo) gsap.set(photo, { scale: 1.06 });

  const headingLines = gsap.utils.toArray<HTMLElement>('[data-heading-line]');
  gsap.set(headingLines, { yPercent: 110 });

  if (chars.length || fades.length || photo) {
    const tl = gsap.timeline({ defaults: { ease } });
    // 12 letters: last one starts at 0.33s, ends at 0.83s
    tl.to(chars, { yPercent: 0, filter: 'blur(0px)', duration: 0.5, stagger: 0.03, clearProps: 'filter' }, 0)
      .to(fades, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, clearProps: 'transform' }, 0.2); // last fade ends at 0.85s
    if (photo) tl.to(photo, { scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'transform' }, 0);
  }

  // ---------- Selected work: stacking cards ----------
  // Each card sticks below the navbar; while the next one slides up over it, the
  // covered card scales to 0.94 and dims (scrubbed to scroll, so it reverses cleanly).
  // Desktop only, and only when every card fits on screen; otherwise a normal list.
  const stack = document.querySelector<HTMLElement>('[data-stack]');
  if (stack) {
    gsap.matchMedia().add('(min-width: 1024px)', () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-stack-item]', stack);
      const navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) * 16;
      const top = navH + 24;
      const fits = items.every((item) => item.offsetHeight <= window.innerHeight - top - 24);
      if (items.length < 2 || !fits) return;

      stack.style.setProperty('--stack-top', `${top}px`);
      stack.classList.add('stack-on');

      items.slice(0, -1).forEach((item, i) => {
        const card = item.querySelector<HTMLElement>('[data-stack-card]')!;
        const dim = item.querySelector<HTMLElement>('[data-stack-dim]')!;
        gsap
          .timeline({
            scrollTrigger: { trigger: items[i + 1], start: 'top bottom', end: `top ${top}px`, scrub: true },
          })
          .to(card, { scale: 0.94, ease: 'none' }, 0)
          .to(dim, { opacity: 0.6, ease: 'none' }, 0);
      });

      // Undo when leaving the desktop breakpoint (matchMedia reverts the tweens itself)
      return () => stack.classList.remove('stack-on');
    });
  }

  // ---------- Section headings: mask reveal, once ----------
  // Lines of one heading go together (Contact has two), so they are handled per heading.
  const headings = [...new Set(headingLines.map((l) => l.closest('h2')!))];
  const showHeading = (h: Element, animate: boolean) => {
    const lines = h.querySelectorAll('[data-heading-line]');
    if (animate) gsap.to(lines, { yPercent: 0, duration: 0.7, ease, stagger: 0.08, clearProps: 'transform' });
    else gsap.set(lines, { clearProps: 'transform' });
  };
  onceReached(headings, showHeading); // once only, never on scroll up

  // ---------- Education timeline ----------
  // The line's tip follows a fixed point 70% down the viewport, so it is drawn exactly
  // as far as you have scrolled; a dot turns red as the tip passes it (and back on scroll up).
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (timeline) {
    gsap.fromTo(
      timeline,
      { '--draw': 0 },
      { '--draw': 1, ease: 'none', scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 70%', scrub: true } },
    );
    // Each entry (dot + text) appears when the line reaches its dot, and hides again on scroll up
    timeline.classList.add('armed');
    timeline.querySelectorAll<HTMLElement>('[data-timeline-dot]').forEach((dot) => {
      const entry = dot.closest('li')!;
      ScrollTrigger.create({
        trigger: dot,
        start: 'center 70%',
        onEnter: () => entry.classList.add('reached'),
        onLeaveBack: () => entry.classList.remove('reached'),
      });
    });
  }

  // ---------- Skills: magnetic tiles ----------
  // Only with a real mouse; touch screens have no hover to pull toward.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const MAX = 6; // px
    gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((tile) => {
      const toX = gsap.quickTo(tile, 'x', { duration: 0.3, ease });
      const toY = gsap.quickTo(tile, 'y', { duration: 0.3, ease });
      tile.addEventListener('pointermove', (e) => {
        const r = tile.getBoundingClientRect();
        // -1 … 1 from the tile's centre to its edge
        const dx = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2));
        const dy = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2));
        toX(dx * MAX);
        toY(dy * MAX);
      });
      tile.addEventListener('pointerleave', () => {
        toX(0);
        toY(0);
      });
    });
  }

  // ---------- About stats: count up from 0, once ----------
  // The number in the HTML is the real value (shown without JS / reduced motion).
  const counters = gsap.utils.toArray<HTMLElement>('[data-count]');
  if (counters.length) {
    const render = (el: HTMLElement, n: number, decimals: number) => {
      el.textContent = n.toFixed(decimals) + el.dataset.suffix;
    };
    const count = (el: HTMLElement, onScreen: boolean) => {
      const target = Number(el.dataset.count);
      const decimals = (el.dataset.count!.split('.')[1] ?? '').length;
      if (!onScreen) return render(el, target, decimals); // skipped past: real number straight away
      const state = { n: 0 };
      gsap.to(state, { n: target, duration: 1.4, ease: 'power2.out', onUpdate: () => render(el, state.n, decimals) });
    };
    for (const el of counters) render(el, 0, (el.dataset.count!.split('.')[1] ?? '').length);
    onceReached(counters, count);
  }

  // ---------- Footer curtain ----------
  // The footer sits fixed behind the page, which leaves room for it at the end, so the page
  // lifts away to reveal it. Only when the footer fits comfortably on screen; on short
  // screens it stays a normal footer (the letters still slide up as it scrolls in).
  const page = document.querySelector<HTMLElement>('[data-page]');
  const footer = document.querySelector<HTMLElement>('[data-footer]');
  if (page && footer) {
    const setCurtain = () => {
      const h = footer.offsetHeight;
      root.style.setProperty('--footer-h', `${h}px`);
      root.classList.toggle('curtain', h <= window.innerHeight * 0.85);
    };
    setCurtain();
    let lastH = footer.offsetHeight;
    new ResizeObserver(() => {
      if (footer.offsetHeight === lastH) return;
      lastH = footer.offsetHeight;
      setCurtain();
      ScrollTrigger.refresh();
    }).observe(footer);
    window.addEventListener('resize', setCurtain, { passive: true });

    // Letters rise as the footer comes into view: from the page's bottom edge reaching the
    // bottom of the screen to the footer being fully shown (scrubbed, so it reverses too).
    const letters = gsap.utils.toArray<HTMLElement>('[data-wordmark-char]', footer);
    gsap.set(letters, { yPercent: 105 });
    gsap.to(
      letters,
      {
        yPercent: 0,
        ease: 'none',
        stagger: 0.05,
        scrollTrigger: {
          trigger: page,
          start: 'bottom bottom',
          // finish 40px before the very end so the last letter is fully up at the bottom
          end: () => `bottom ${window.innerHeight - footer.offsetHeight + 40}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}
