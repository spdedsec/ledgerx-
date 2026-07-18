import { createTheme, alpha, type ThemeOptions, type PaletteMode } from '@mui/material/styles';
import { RADIUS, FONT_FAMILY, darkPalette, lightPalette } from '@/constants/theme.constants';

function buildTheme(mode: PaletteMode) {
  const tokens = mode === 'dark' ? darkPalette : lightPalette;

  const options: ThemeOptions = {
    palette: {
      mode,
      primary: tokens.primary,
      secondary: tokens.secondary,
      success: tokens.success,
      error: tokens.error,
      warning: tokens.warning,
      background: {
        default: tokens.background.default,
        paper: tokens.background.paper,
      },
      text: tokens.text,
      divider: tokens.surface.outline,
    },
    shape: {
      borderRadius: RADIUS.md,
    },
    typography: {
      fontFamily: FONT_FAMILY,
      h1: { fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { fontWeight: 800, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.01em' },
      h4: { fontWeight: 700, letterSpacing: '-0.01em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600 },
      body1: { fontSize: '0.95rem' },
      body2: { fontSize: '0.85rem' },
      button: { fontWeight: 600, textTransform: 'none' },
      overline: { fontWeight: 600, letterSpacing: '0.06em' },
    },
    shadows: [
      'none',
      '0 1px 2px rgba(0,0,0,0.16)',
      '0 2px 6px rgba(0,0,0,0.18)',
      '0 4px 10px rgba(0,0,0,0.20)',
      '0 6px 16px rgba(0,0,0,0.22)',
      '0 8px 20px rgba(0,0,0,0.24)',
      ...Array(19).fill('0 12px 28px rgba(0,0,0,0.28)'),
    ] as ThemeOptions['shadows'],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: tokens.background.default,
            scrollbarColor: `${alpha(tokens.text.secondary, 0.3)} transparent`,
          },
          '::selection': {
            backgroundColor: alpha(tokens.primary.main, 0.35),
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderRadius: RADIUS.lg,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.lg,
            border: `1px solid ${tokens.surface.outline}`,
            backgroundColor: tokens.background.paper,
            transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.pill,
            paddingInline: 20,
            paddingBlock: 9,
          },
          containedPrimary: {
            boxShadow: 'none',
            '&:hover': { boxShadow: `0 4px 14px ${alpha(tokens.primary.main, 0.35)}` },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: RADIUS.xl,
            border: `1px solid ${tokens.surface.outline}`,
          },
        },
      },
      MuiTextField: {
        defaultProps: { variant: 'outlined' },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.md,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.pill,
            fontWeight: 600,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.md,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: RADIUS.md,
            border: `1px solid ${tokens.surface.outline}`,
          },
        },
      },
    },
  };

  return createTheme(options);
}

export const darkTheme = buildTheme('dark');
export const lightTheme = buildTheme('light');
