import { readProducts } from '../utils/readProducts.js';

export const groupProductsByCategories = async () => {
  const grouped = Object.create(null);
  for (const { category, name } of await readProducts()) {
    if (!category || !name) continue;
    (grouped[category] ??= []).push(name);
  }
  return grouped;
};

groupProductsByCategories().then(console.log);
