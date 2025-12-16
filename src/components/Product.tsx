import type { Product } from '@/lib/definitions';
import { useCurrency } from '@/hooks/use-currency';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Product({ product }: { product: Product }) {
  const { format } = useCurrency();

  return (
    <Card
      key={product.id}
      className='cursor-default tracking-wide transition-shadow hover:shadow-lg'
    >
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent className='grow'>
        <p className='text-muted-foreground text-sm'>{product.description}</p>
      </CardContent>
      <CardFooter>
        <CardDescription className='font-medium'>
          {format(product.priceHUF)}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
