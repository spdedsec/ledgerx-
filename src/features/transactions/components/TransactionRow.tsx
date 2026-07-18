import { useState, memo } from 'react';
import { Box, Typography, IconButton, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { MoreVertical, Pencil, Copy, Trash2 } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Transaction, Category, Account } from '@/types/entities.types';
import { formatSignedCurrency, formatDate } from '@/utils/format';

interface TransactionRowProps {
  style: CSSProperties;
  transaction: Transaction;
  category?: Category;
  account?: Account;
  onEdit: (t: Transaction) => void;
  onDuplicate: (t: Transaction) => void;
  onDelete: (t: Transaction) => void;
}

function TransactionRowComponent({
  style,
  transaction,
  category,
  account,
  onEdit,
  onDuplicate,
  onDelete,
}: TransactionRowProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const closeMenu = () => setAnchorEl(null);

  return (
    <Box
      style={style}
      onContextMenu={(e) => {
        e.preventDefault();
        setAnchorEl(e.currentTarget);
      }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: 1.5,
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
        '&:hover': { bgcolor: 'action.hover' },
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: '10px',
          bgcolor: (category?.color ?? '#9AA0A6') + '1F',
          flexShrink: 0,
        }}
      />
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="body2" fontWeight={600} noWrap>
          {transaction.title}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap>
          {category?.name ?? 'Uncategorized'} · {account?.name ?? ''} · {formatDate(transaction.date)}
        </Typography>
      </Box>
      <Typography
        variant="body2"
        fontWeight={700}
        sx={{ color: transaction.type === 'income' ? 'success.main' : 'error.main', flexShrink: 0, mr: 0.5 }}
      >
        {formatSignedCurrency(transaction.amount, transaction.type)}
      </Typography>
      <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
        <MoreVertical size={16} />
      </IconButton>

      <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={closeMenu}>
        <MenuItem
          onClick={() => {
            onEdit(transaction);
            closeMenu();
          }}
        >
          <ListItemIcon>
            <Pencil size={16} />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            onDuplicate(transaction);
            closeMenu();
          }}
        >
          <ListItemIcon>
            <Copy size={16} />
          </ListItemIcon>
          <ListItemText>Duplicate</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            onDelete(transaction);
            closeMenu();
          }}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <Trash2 size={16} color="currentColor" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
}

export const TransactionRow = memo(TransactionRowComponent);
