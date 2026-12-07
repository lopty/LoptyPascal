import { useEffect } from 'react';

/** Progressive enhancement: prerendered content is visible without JavaScript. */
export function useRevealMotion(pathname: string) {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>(
      '.home-service-row, .case-card, .client-source-grid article, .mention-card, .insight-card, .sx-card, .sx-grid>div, .photo-gallery figure',
    ));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    cards.forEach((card, i) => {
      // Do not delay above-the-fold content, including on deep links.
      if (card.getBoundingClientRect().top < window.innerHeight) return;
      card.style.setProperty('--reveal-delay', `${i % 3 * 65}ms`);
      card.classList.add('reveal-ready');
      observer.observe(card);
    });
    const revealAll = () => {
      if (!preference.matches) return;
      cards.forEach(card => card.classList.add('is-revealed'));
      observer.disconnect();
    };
    preference.addEventListener('change', revealAll);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', revealAll);
      cards.forEach(card => {
        card.classList.remove('reveal-ready', 'is-revealed');
        card.style.removeProperty('--reveal-delay');
      });
    };
  }, [pathname]);
}
