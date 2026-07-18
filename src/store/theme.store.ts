import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemePreference = 'light' | 'dark' | 'system';

interface ThemeState {
  preference: ThemePreference;
  setPreference: (pref: ThemePreference) => void;
  resolvedMode: () => 'light' | 'dark';
}

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      preference: 'system',
      setPreference: (pref) => set({ preference: pref }),
      resolvedMode: () => {
        const { preference } = get();
        if (preference === 'system') {
          return systemPrefersDark() ? 'dark' : 'light';
        }
        return preference;
      },
    }),
    { name: 'ledger-theme' },
  ),
);
