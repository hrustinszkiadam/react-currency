import { CurrencyContext } from '@/contexts/currency-context';
import { useContext } from 'react';

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }

  return context;
};
