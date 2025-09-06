import { readProducts } from '../utils/readProducts.js';

export const getUniqueCategories = async () => {
  const products = await readProducts();
  return [...new Set(products.map((p) => p.category))];
};

getUniqueCategories().then((cats) => {
  console.log('Unique categories:', cats);
});
