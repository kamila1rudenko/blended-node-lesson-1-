import { readProducts } from '../utils/readProducts.js';

export const getUniqueCategories = async () => {
  const products = await readProducts();
  const set = new Set();
  for (const { category } of products) {
    if (category) set.add(category);
  }
  return [...set];
};

getUniqueCategories().then((cats) => console.log('Unique categories:', cats));
