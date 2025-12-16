import { CurrencyContext } from '@/contexts/currency-context';
import { useLocalStorage } from '@/hooks/use-localstorage';
import {
  currencies,
  type Currency,
  defaultCurrency,
  exchangeRates,
} from '@/lib/definitions';
import type { PropsWithChildren } from 'react';

export default function CurrencyProvider({ children }: PropsWithChildren) {
  const [currency, _setCurrency] = useLocalStorage<Currency>(
    'currency',
    defaultCurrency,
  );

  const setCurrency = (newCurrency: Currency) => {
    if (!currencies.includes(newCurrency)) {
      throw new Error(`Unsupported currency: ${newCurrency}`);
    }
    _setCurrency(newCurrency);
  };

  const format = (amount: number) => {
    if (Number.isNaN(amount)) throw new Error('Amount must be a valid number');
    if (amount / exchangeRates.HUF != amount)
      throw new Error('Amount must be in HUF');

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      currencyDisplay: 'symbol',
    }).format(amount * exchangeRates[currency]);
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, currencies, format }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}
