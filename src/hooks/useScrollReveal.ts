import { useEffect, useRef } from 'react';

/**
 * Custom Scroll Reveal Hook using the native IntersectionObserver API.
 * Detects elements with the class 'reveal-item' inside the referenced container
 * and adds the 'reveal-visible' class when they enter the viewport.
 */
export function useScrollReveal() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null, // relative to document viewport
      rootMargin: '0px 0px -60px 0px', // slightly offset trigger to feel more active
      threshold: 0.05, // triggers when 5% of the element is visible
    };

    const revealCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          // Unobserve after showing so it stays in place
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);

    const container = containerRef.current;
    if (container) {
      const items = container.querySelectorAll('.reveal-item');
      items.forEach((item) => {
        observer.observe(item);
      });
    }

    return () => {
      if (container) {
        const items = container.querySelectorAll('.reveal-item');
        items.forEach((item) => {
          observer.unobserve(item);
        });
      }
    };
  }, []);

  return containerRef;
}
