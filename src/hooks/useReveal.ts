import { useEffect, useRef } from 'react';

/**
 * Adds .in to each [data-reveal] inside the returned ref as it scrolls into view, the ones that arrive together one
 * after another, and gives the cards the pointer's position for their light. Nothing waits for it without .motion
 * (index.html sets it unless the visitor asked for reduced motion). It looks for them once: key them by position, never by
 * their words, or changing the language would put new ones on the page that stay hidden.
 */
export function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null);

    useEffect(() => {
        const root = ref.current;
        if (!root || !document.documentElement.classList.contains('motion')) return;

        const observer = new IntersectionObserver((entries) => {
            entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
                .forEach((entry, i) => {
                    const element = entry.target as HTMLElement;
                    element.style.setProperty('--d', `${Math.min(i, 5) * 90}ms`);
                    element.classList.add('in');
                    observer.unobserve(element);
                });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        root.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

        const followPointer = (event: PointerEvent) => {
            const card = (event.target as Element).closest<HTMLElement>('.tile, .platform, .steps li');
            if (!card) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${event.clientX - box.left}px`);
            card.style.setProperty('--my', `${event.clientY - box.top}px`);
        };
        root.addEventListener('pointermove', followPointer, { passive: true });

        return () => {
            observer.disconnect();
            root.removeEventListener('pointermove', followPointer);
        };
    }, []);

    return ref;
}
