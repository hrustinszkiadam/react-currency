import type { Product } from '@/lib/definitions';
import { faker } from '@faker-js/faker';

const newProcuct = (): Product => ({
  id: faker.number.int({ min: 1, max: 100000 }),
  name: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  priceHUF: faker.number.int({ min: 500, max: 1000000 }),
});

export const generateProducts = (count: number): Product[] => {
  return Array.from({ length: count }, newProcuct);
};
