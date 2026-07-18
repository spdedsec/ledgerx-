import { ToggleButtonGroup, ToggleButton } from '@mui/material';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useThemeStore, type ThemePreference } from '@/store/theme.store';
import { SettingsSection } from './SettingsSection';

export function AppearanceSection() {
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  return (
    <SettingsSection title="Theme" description="Choose how Ledger looks.">
      <ToggleButtonGroup
        exclusive
        size="small"
        value={preference}
        onChange={(_, v) => v && setPreference(v as ThemePreference)}
      >
        <ToggleButton value="light">
          <Sun size={15} style={{ marginRight: 6 }} /> Light
        </ToggleButton>
        <ToggleButton value="dark">
          <Moon size={15} style={{ marginRight: 6 }} /> Dark
        </ToggleButton>
        <ToggleButton value="system">
          <Monitor size={15} style={{ marginRight: 6 }} /> System
        </ToggleButton>
      </ToggleButtonGroup>
    </SettingsSection>
  );
}
