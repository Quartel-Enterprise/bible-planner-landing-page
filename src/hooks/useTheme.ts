import { useCallback, useEffect, useState } from 'react';

export type ThemePreference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';

// Storage throws where the browser blocks it; the page then follows the system.
const readPreference = (): ThemePreference => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === 'light' || saved === 'dark' ? saved : 'system';
    } catch {
        return 'system';
    }
};

/** The theme picked, kept for the next visit. index.html applies the same rule before the first paint. */
export function useTheme() {
    const [preference, setPreference] = useState<ThemePreference>(readPreference);

    useEffect(() => {
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
        const apply = () => {
            const dark = preference === 'dark' || (preference === 'system' && systemDark.matches);
            document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
        };
        apply();
        systemDark.addEventListener('change', apply);
        return () => systemDark.removeEventListener('change', apply);
    }, [preference]);

    const choose = useCallback((next: ThemePreference) => {
        setPreference(next);
        try {
            if (next === 'system') localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // The choice still holds for this visit.
        }
    }, []);

    return { preference, choose };
}
