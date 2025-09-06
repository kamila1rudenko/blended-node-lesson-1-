import { readProducts } from '../utils/readProducts.js';

export const groupProductsByCategories = async () => {
  const products = await readProducts();
  return products.reduce((acc, { category, name }) => {
    if (!category || !name) return acc;
    (acc[category] ??= []).push(name);
    return acc;
  }, Object.create(null));
};

groupProductsByCategories().then(console.log);
