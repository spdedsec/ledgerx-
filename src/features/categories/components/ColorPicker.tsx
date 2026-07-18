import { Box, Typography, ButtonBase, TextField } from '@mui/material';
import { Check } from 'lucide-react';
import { CATEGORY_COLOR_PRESETS } from '@/constants/theme.constants';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
        Color
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
        {CATEGORY_COLOR_PRESETS.map((color) => {
          const selected = value.toLowerCase() === color.toLowerCase();
          return (
            <ButtonBase
              key={color}
              onClick={() => onChange(color)}
              sx={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                bgcolor: color,
                display: 'grid',
                placeItems: 'center',
                border: selected ? '2px solid white' : '2px solid transparent',
                boxShadow: selected ? `0 0 0 2px ${color}` : 'none',
              }}
            >
              {selected && <Check size={14} color="#fff" />}
            </ButtonBase>
          );
        })}
      </Box>
      <TextField
        size="small"
        label="Custom hex"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="#8B7CFA"
        fullWidth
      />
    </Box>
  );
}
