import type { Currency } from '@/lib/definitions';
import { createContext } from 'react';

export type CurrencyContextType = {
  currency: Currency;
  currencies: readonly Currency[];
  setCurrency: (currency: Currency) => void;
  format: (amount: number) => string;
};

export const CurrencyContext = createContext<CurrencyContextType | null>(null);
