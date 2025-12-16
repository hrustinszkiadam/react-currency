export const exchangeRates = {
  HUF: 1,
  AUD: 0.004605573,
  EUR: 0.0026023919,
  GBP: 0.0022860856,
  USD: 0.0030587582,
} as const;

export type Currency = keyof typeof exchangeRates;
export const currencies = Object.keys(exchangeRates).sort((a, b) =>
  a.localeCompare(b),
) as readonly Currency[];
export const defaultCurrency: Currency = 'HUF';

export type Product = {
  id: number;
  name: string;
  description: string;
  priceHUF: number;
};

export type Theme = 'dark' | 'light' | 'system';
