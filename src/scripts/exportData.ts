
import { MOCK_PRODUCTS, MOCK_LENDERS, CATEGORY_HIERARCHY } from '../data/mockData';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const data = {
    products: MOCK_PRODUCTS,
    lenders: MOCK_LENDERS,
    categories: CATEGORY_HIERARCHY
};

const outputPath = path.resolve(__dirname, '../../backend/fixtures_data.json');

fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));

console.log(`Data exported successfully to ${outputPath}`);
