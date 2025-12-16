import CurrencyComboBox from './CurrencyComboBox';
import { ModeToggle } from './ui/theme-toggle';

export default function Header() {
  return (
    <div className='border-border flex h-48 w-full flex-col items-center justify-between border-b p-8 tracking-wide md:h-32 md:flex-row'>
      <h1 className='text-center text-xl font-bold md:text-2xl lg:text-3xl'>
        Products
      </h1>
      <div className='flex grow items-center justify-end gap-8'>
        <div className='flex items-center gap-x-4 gap-y-2 md:flex-row'>
          <span className='text-lg font-medium tracking-wider'>Currency</span>
          <CurrencyComboBox />
        </div>
        <ModeToggle />
      </div>
    </div>
  );
}
