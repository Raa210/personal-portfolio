import { useEffect } from 'react';

export function useScrollReveal(key: string | null, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (els.length === 0) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => {
        el.dataset.revealed = 'true';
      });
      return undefined;
    }

    const thresholdY = window.innerHeight * 0.96;
    const pending: HTMLElement[] = [];
    els.forEach((el) => {
      if (el.dataset.revealed === 'true') return;
      if (el.getBoundingClientRect().top <= thresholdY) {
        el.dataset.revealed = 'true';
      } else {
        pending.push(el);
      }
    });

    if (pending.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.dataset.revealed = 'true';
          observer.unobserve(target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
    );

    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled, key]);
}
