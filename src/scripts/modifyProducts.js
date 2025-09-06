import { readProducts } from '../utils/readProducts.js';
import { writeProducts } from '../utils/writeProducts.js';

export const modifyProducts = async () => {
  const products = await readProducts();
  const stripped = products.map(({ name, price, category }) => ({
    name,
    price,
    category,
  }));
  await writeProducts(stripped);
  console.log('Descriptions removed. File rewritten.');
};

modifyProducts();
