// Personal research: custom hook using the IntersectionObserver API
// Adds the "is-visible" class when an element scrolls into view (fade-in effect)
import { useEffect, useRef } from 'react';

const useReveal = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
};

export default useReveal;
