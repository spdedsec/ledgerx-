import { Box, Stack, Typography, Chip, IconButton, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import { resolveIcon } from '@/constants/icon-options.constants';
import type { Category } from '@/types/entities.types';

interface CategoryCardProps {
  category: Category;
  onEdit: (c: Category) => void;
  onDelete: (c: Category) => void;
  index?: number;
}

export function CategoryCard({ category, onEdit, onDelete, index = 0 }: CategoryCardProps) {
  const Icon = resolveIcon(category.icon);

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.02 }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 1.5,
        borderRadius: 3,
        border: (t) => `1px solid ${t.palette.divider}`,
        '&:hover .category-actions': { opacity: 1 },
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: '10px',
          bgcolor: category.color + '1F',
          color: category.color,
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <Icon size={18} />
      </Box>

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="body2" fontWeight={600} noWrap>
          {category.name}
        </Typography>
        <Chip
          label={category.type}
          size="small"
          sx={{ height: 18, fontSize: 11, mt: 0.25, textTransform: 'capitalize' }}
        />
      </Box>

      <Stack direction="row" className="category-actions" sx={{ opacity: 0, transition: 'opacity 120ms ease' }}>
        <Tooltip title="Edit">
          <IconButton size="small" onClick={() => onEdit(category)}>
            <Pencil size={15} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton size="small" onClick={() => onDelete(category)}>
            <Trash2 size={15} />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}
