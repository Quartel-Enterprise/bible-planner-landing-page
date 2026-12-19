import { useEffect, useRef } from 'react';

/**
 * Adds .in to each [data-reveal] inside the returned ref as it scrolls into view, the ones that arrive together one
 * after another, and gives the cards the pointer's position for their light. Nothing waits for it without .motion
 * (index.html sets it unless the visitor asked for reduced motion). Those that join the page
 * later are watched too.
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
        const watch = (parent: Element) => parent.querySelectorAll('[data-reveal]:not(.in)').forEach((element) => observer.observe(element));
        watch(root);
        const additions = new MutationObserver((records) => {
            for (const { addedNodes } of records) {
                addedNodes.forEach((node) => {
                    if (!(node instanceof Element)) return;
                    if (node.matches('[data-reveal]')) observer.observe(node);
                    watch(node);
                });
            }
        });
        additions.observe(root, { childList: true, subtree: true });

        // Once a frame at most: the position needs the card measured.
        let frame = 0;
        const followPointer = ({ target, clientX, clientY }: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const card = (target as Element).closest<HTMLElement>('.tile, .platform, .steps li');
                if (!card) return;
                const box = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${clientX - box.left}px`);
                card.style.setProperty('--my', `${clientY - box.top}px`);
            });
        };
        root.addEventListener('pointermove', followPointer, { passive: true });

        return () => {
            observer.disconnect();
            additions.disconnect();
            cancelAnimationFrame(frame);
            root.removeEventListener('pointermove', followPointer);
        };
    }, []);

    return ref;
}
