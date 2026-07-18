import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/ui.store';

const NAV_KEYS: Record<string, string> = {
  d: '/',
  t: '/transactions',
  c: '/categories',
  b: '/budgets',
  a: '/analytics',
  r: '/recurring',
  s: '/settings',
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const openQuickAdd = useUIStore((s) => s.openQuickAdd);
  const openShortcutsHelp = useUIStore((s) => s.openShortcutsHelp);
  const awaitingSecondKey = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (isTypingTarget(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;

      if (awaitingSecondKey.current) {
        awaitingSecondKey.current = false;
        clearTimeout(resetTimer.current);
        const path = NAV_KEYS[e.key.toLowerCase()];
        if (path) {
          e.preventDefault();
          navigate(path);
        }
        return;
      }

      if (e.key === 'g') {
        awaitingSecondKey.current = true;
        resetTimer.current = setTimeout(() => {
          awaitingSecondKey.current = false;
        }, 800);
        return;
      }

      if (e.key === 'n') {
        e.preventDefault();
        openQuickAdd();
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        navigate('/transactions');
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        openShortcutsHelp();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(resetTimer.current);
    };
  }, [navigate, openQuickAdd, openShortcutsHelp]);
}
