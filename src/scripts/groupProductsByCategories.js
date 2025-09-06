import { readProducts } from '../utils/readProducts.js';

export const groupProductsByCategories = async () => {
  const products = await readProducts();
  const grouped = products.reduce((acc, { category, name }) => {
    acc[category] ||= [];
    acc[category].push(name);
    return acc;
  }, {});
  return grouped;
};

groupProductsByCategories().then((obj) => {
  console.log('Grouped by categories:');
  console.log(obj);
});
