import { TextField, MenuItem, Stack } from '@mui/material';
import { useSettingsStore, DATE_FORMAT_PATTERNS, type CurrencyCode, type DateFormatKey } from '@/store/settings.store';
import { SettingsSection } from './SettingsSection';

const CURRENCIES: { code: CurrencyCode; label: string }[] = [
  { code: 'INR', label: 'Indian Rupee (₹)' },
  { code: 'USD', label: 'US Dollar ($)' },
  { code: 'EUR', label: 'Euro (€)' },
  { code: 'GBP', label: 'British Pound (£)' },
  { code: 'JPY', label: 'Japanese Yen (¥)' },
  { code: 'AUD', label: 'Australian Dollar (A$)' },
  { code: 'CAD', label: 'Canadian Dollar (C$)' },
];

export function LocaleSection() {
  const currency = useSettingsStore((s) => s.currency);
  const setCurrency = useSettingsStore((s) => s.setCurrency);
  const dateFormat = useSettingsStore((s) => s.dateFormat);
  const setDateFormat = useSettingsStore((s) => s.setDateFormat);

  return (
    <SettingsSection title="Currency & Date Format" description="Applies across the whole app.">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          select
          label="Currency"
          size="small"
          fullWidth
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        >
          {CURRENCIES.map((c) => (
            <MenuItem key={c.code} value={c.code}>
              {c.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Date Format"
          size="small"
          fullWidth
          value={dateFormat}
          onChange={(e) => setDateFormat(e.target.value as DateFormatKey)}
        >
          {(Object.keys(DATE_FORMAT_PATTERNS) as DateFormatKey[]).map((key) => (
            <MenuItem key={key} value={key}>
              {DATE_FORMAT_PATTERNS[key]}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </SettingsSection>
  );
}
