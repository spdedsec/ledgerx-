import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD';
export type DateFormatKey = 'd_MMM_yyyy' | 'MM_dd_yyyy' | 'dd_MM_yyyy' | 'yyyy_MM_dd';

export const DATE_FORMAT_PATTERNS: Record<DateFormatKey, string> = {
  d_MMM_yyyy: 'd MMM yyyy',
  MM_dd_yyyy: 'MM/dd/yyyy',
  dd_MM_yyyy: 'dd/MM/yyyy',
  yyyy_MM_dd: 'yyyy-MM-dd',
};

interface SettingsState {
  currency: CurrencyCode;
  dateFormat: DateFormatKey;
  setCurrency: (currency: CurrencyCode) => void;
  setDateFormat: (format: DateFormatKey) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      currency: 'INR',
      dateFormat: 'd_MMM_yyyy',
      setCurrency: (currency) => set({ currency }),
      setDateFormat: (dateFormat) => set({ dateFormat }),
    }),
    { name: 'ledger-settings' },
  ),
);
