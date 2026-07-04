
import { productService } from './services/api';

async function main() {
    try {
        console.log("Fetching products...");
        const products = await productService.getAll();
        console.log(`Fetched ${products.length} products`);
        if (products.length > 0) {
            console.log("First product:", JSON.stringify(products[0], null, 2));
        }
    } catch (e) {
        console.error("Error:", e);
    }
}

main();
