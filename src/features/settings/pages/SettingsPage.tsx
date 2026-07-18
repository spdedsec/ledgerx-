import { Box, Typography } from '@mui/material';
import { AppearanceSection } from '../components/AppearanceSection';
import { LocaleSection } from '../components/LocaleSection';
import { BackupSection } from '../components/BackupSection';
import { DangerZoneSection } from '../components/DangerZoneSection';
import { AboutSection } from '../components/AboutSection';

export function SettingsPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 640 }}>
      <Typography variant="h4" fontWeight={800}>
        Settings
      </Typography>

      <AppearanceSection />
      <LocaleSection />
      <BackupSection />
      <DangerZoneSection />
      <AboutSection />
    </Box>
  );
}
