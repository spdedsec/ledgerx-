import { Component, type ReactNode } from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // eslint-disable-next-line no-console
    console.error('Ledger encountered an unexpected error:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Stack alignItems="center" justifyContent="center" spacing={2} sx={{ py: 10, textAlign: 'center' }}>
          <Box sx={{ color: 'error.main' }}>
            <AlertTriangle size={32} />
          </Box>
          <Typography variant="h6" fontWeight={700}>
            Something went wrong
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
            This section hit an unexpected error. Your data is safe — it's stored locally and untouched.
          </Typography>
          <Button variant="contained" onClick={this.handleReset}>
            Try Again
          </Button>
        </Stack>
      );
    }

    return this.props.children;
  }
}
