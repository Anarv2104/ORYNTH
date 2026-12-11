import { useRef, useEffect, useState, type RefObject } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
}

interface UseScrollAnimationReturn {
  ref: RefObject<HTMLElement>;
  shouldAnimate: boolean;
}

/**
 * Reveals content when it enters the viewport and resets it once it is below the viewport again,
 * so it replays when scrolled down into view. Content in view is always shown, whatever the scroll
 * direction (the earlier direction check could leave a section invisible after an anchor jump).
 */
export function useScrollAnimation(options: UseScrollAnimationOptions = {}): UseScrollAnimationReturn {
  const { threshold = 0.2, rootMargin = '-20px' } = options;
  const ref = useRef<HTMLElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldAnimate(true);
          } else if (entry.boundingClientRect.top > 0) {
            setShouldAnimate(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref: ref as RefObject<HTMLElement>, shouldAnimate };
}
