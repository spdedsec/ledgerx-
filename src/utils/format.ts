import { format, parseISO } from 'date-fns';
import { useSettingsStore, DATE_FORMAT_PATTERNS, type CurrencyCode } from '@/store/settings.store';

const LOCALE_BY_CURRENCY: Record<CurrencyCode, string> = {
  INR: 'en-IN',
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
  JPY: 'ja-JP',
  AUD: 'en-AU',
  CAD: 'en-CA',
};

function currencyFormatterFor(currency: CurrencyCode): Intl.NumberFormat {
  return new Intl.NumberFormat(LOCALE_BY_CURRENCY[currency], {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  });
}

/**
 * Reads the live currency/date-format preference from the settings store.
 * Not a hook — safe to call from anywhere, including outside components.
 * Reflects the latest value on every call, so it stays in sync as long as the
 * calling component re-renders for any reason after a settings change.
 */
export function formatCurrency(amount: number): string {
  const { currency } = useSettingsStore.getState();
  return currencyFormatterFor(currency).format(amount);
}

export function formatSignedCurrency(amount: number, type: 'income' | 'expense'): string {
  const sign = type === 'income' ? '+' : '−';
  return `${sign}${formatCurrency(Math.abs(amount))}`;
}

export function formatDate(iso: string, pattern?: string): string {
  const resolvedPattern = pattern ?? DATE_FORMAT_PATTERNS[useSettingsStore.getState().dateFormat];
  try {
    return format(parseISO(iso), resolvedPattern);
  } catch {
    return iso;
  }
}

export function currentMonthKey(): string {
  return format(new Date(), 'yyyy-MM');
}
