import { readProducts } from '../utils/readProducts.js';

const getProductsByMinPrice = async (minPrice) => {
  const array = await readProducts();
  const filteredArray = array.filter(({ price }) => price >= minPrice);
  console.table(filteredArray);
};

getProductsByMinPrice(800);
