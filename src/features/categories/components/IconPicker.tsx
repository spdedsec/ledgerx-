import { Box, ButtonBase, Typography } from '@mui/material';
import { ICON_NAMES, resolveIcon } from '@/constants/icon-options.constants';

interface IconPickerProps {
  value: string;
  onChange: (name: string) => void;
  accentColor: string;
}

export function IconPicker({ value, onChange, accentColor }: IconPickerProps) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
        Icon
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 1,
          maxHeight: 176,
          overflowY: 'auto',
          pr: 0.5,
        }}
      >
        {ICON_NAMES.map((name) => {
          const Icon = resolveIcon(name);
          const selected = value === name;
          return (
            <ButtonBase
              key={name}
              onClick={() => onChange(name)}
              sx={{
                aspectRatio: '1',
                borderRadius: '10px',
                display: 'grid',
                placeItems: 'center',
                border: '1px solid',
                borderColor: selected ? accentColor : 'divider',
                bgcolor: selected ? accentColor + '1F' : 'transparent',
                color: selected ? accentColor : 'text.secondary',
                transition: 'all 120ms ease',
              }}
            >
              <Icon size={17} />
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
