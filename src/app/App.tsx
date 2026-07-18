import { useEffect, useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { RouterProvider } from 'react-router-dom';
import { darkTheme, lightTheme } from '@/styles/theme';
import { useThemeStore } from '@/store/theme.store';
import { router } from './router';

export function App() {
  const preference = useThemeStore((s) => s.preference);
  const resolvedMode = useThemeStore((s) => s.resolvedMode);
  const [mode, setMode] = useState(resolvedMode());

  useEffect(() => {
    setMode(resolvedMode());
    if (preference !== 'system') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => setMode(resolvedMode());
    mql.addEventListener('change', listener);
    return () => mql.removeEventListener('change', listener);
  }, [preference, resolvedMode]);

  return (
    <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
