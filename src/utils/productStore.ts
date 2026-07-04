import { MOCK_PRODUCTS, Product } from "@/data/mockData";

const STORAGE_KEY = "leasewise_local_products";

export const getProducts = (): Product[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const localProducts: Product[] = stored ? JSON.parse(stored) : [];
        // Prioritize MOCK_PRODUCTS and filter out duplicates from localStorage
        // This prevents corrupted localStorage data from overriding mock products
        return [...MOCK_PRODUCTS, ...localProducts.filter(lp => !MOCK_PRODUCTS.some(mp => mp.id === lp.id))];
    } catch (error) {
        console.error("Failed to load local products:", error);
        return MOCK_PRODUCTS;
    }
};

export const addProduct = (product: Product): void => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const localProducts: Product[] = stored ? JSON.parse(stored) : [];

        const newProducts = [product, ...localProducts];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
    } catch (error) {
        console.error("Failed to save product:", error);
    }
};
