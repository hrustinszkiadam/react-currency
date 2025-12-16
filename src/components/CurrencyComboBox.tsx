import { useCurrency } from '@/hooks/use-currency';
import { ComboBox } from './ui/combobox';

export default function CurrencyComboBox() {
  const { currencies, currency, setCurrency } = useCurrency();

  return (
    <ComboBox
      label='currency'
      items={currencies.map((c) => ({ label: c, value: c }))}
      value={currency}
      setValue={setCurrency}
    />
  );
}
