import fs from 'node:fs/promises';
import path from 'node:path';
import { PATH_FILES_DIR } from '../constants/products.js';
import { readProducts } from '../utils/readProducts.js';

const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const createProductsFiles = async () => {
  await fs.mkdir(PATH_FILES_DIR, { recursive: true });

  const products = await readProducts();
  for (const p of products) {
    const file = path.join(PATH_FILES_DIR, `${slug(p.name)}.json`);
    await fs.writeFile(file, JSON.stringify(p, null, 2));
  }

  console.log(`Created ${products.length} files in ${PATH_FILES_DIR}`);
};

createProductsFiles();
