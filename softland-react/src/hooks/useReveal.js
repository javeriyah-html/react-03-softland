import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered animations for one section.
 *  .reveal         -> fade in + slide up
 *  .reveal-scale   -> phone mockups scale in
 *  .phone--parallax-> subtle parallax movement while scrolling
 *  [data-stagger]  -> children animate in one after another
 * Skipped entirely when the visitor prefers reduced motion.
 */
export default function useReveal(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const trigger = (el, start = 'top 88%') => ({ trigger: el, start, once: true });

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger(el) });
      });

      gsap.utils.toArray('.reveal-scale').forEach((el) => {
        gsap.from(el, { scale: 0.85, y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: trigger(el) });
      });

      gsap.utils.toArray('.phone--parallax').forEach((phone) => {
        gsap.fromTo(phone, { y: 30 }, {
          y: -30, ease: 'none',
          scrollTrigger: { trigger: phone, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        });
      });

      gsap.utils.toArray('[data-stagger]').forEach((grid) => {
        gsap.from(grid.children, {
          y: 50, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: trigger(grid, 'top 85%')
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}