import { readProducts } from '../utils/readProducts.js';

const getTotalPrice = async () => {
  const array = await readProducts();
  const totalPrice = array.reduce((acc, { price }) => {
    return acc + parseFloat(price);
  }, 0);
  console.log('totalPrice', totalPrice);
};

getTotalPrice();
