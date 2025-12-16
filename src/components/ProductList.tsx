import { generateProducts } from '@/data/products';
import Product from './Product';
import { useLocalStorage } from '@/hooks/use-localstorage';
import { Button } from './ui/button';

export default function ProductList() {
  const [products, setProducts] = useLocalStorage(
    'products',
    generateProducts(50),
  );

  const handleRefresh = () => {
    setProducts(generateProducts(50));
  };

  return (
    <div className='bg-background mx-auto grow p-8'>
      <Button
        variant={'outline'}
        className='mb-8 ml-auto block h-fit px-6 text-base tracking-wider md:px-8 md:text-lg'
        onClick={handleRefresh}
      >
        Refresh
      </Button>
      <div className='container mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {products.map((product) => (
          <Product
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}
