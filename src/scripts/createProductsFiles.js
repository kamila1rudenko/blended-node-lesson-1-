import fs from 'node:fs/promises';
import path from 'node:path';
import { PATH_FILES_DIR } from '../constants/products.js';
import { readProducts } from '../utils/readProducts.js';

const toKebab = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/(^-|-$)/g, '');

export const createProductsFiles = async () => {
  const products = await readProducts();
  await fs.mkdir(PATH_FILES_DIR, { recursive: true });

  await Promise.all(
    products.map(async (p) => {
      const filename = `${toKebab(p.name)}.json`;
      const filepath = path.join(PATH_FILES_DIR, filename);
      await fs.writeFile(filepath, JSON.stringify(p, null, 2), 'utf-8');
    }),
  );

  console.log(`Created ${products.length} files in ${PATH_FILES_DIR}`);
};

createProductsFiles();
