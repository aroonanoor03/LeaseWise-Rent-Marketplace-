import { CuratedKit, MOCK_PRODUCTS } from "@/data/mockData";

/**
 * Community Service
 * Handles Curated Kits, Wishlists, and Community features.
 */

const WISHLIST_KEY = "user_wishlist";

export const communityService = {
    /**
     * Returns a list of curated kits (bundles of items).
     */
    getCuratedKits: (): CuratedKit[] => {
        // Mock Curated Kits
        return [
            {
                id: "kit_1",
                title: "Ultimate Wedding Photography Kit",
                description: "Everything you need to shoot a wedding: 2 Cameras, 3 Lenses, and Lighting.",
                productIds: ["prod_1", "prod_8", "prod_18"], // Mapping to mock products
                totalRate: 15500,
                discountedRate: 14000,
                image: "https://images.unsplash.com/photo-1554048612-387768052bf7?auto=format&fit=crop&q=80&w=1000"
            },
            {
                id: "kit_2",
                title: "Glamping Weekend Bundle",
                description: "Luxury tent + Projector + BBQ Grill.",
                productIds: ["prod_5", "prod_7"], // Tent + Speaker
                totalRate: 11000,
                discountedRate: 9500,
                image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=1000"
            }
        ];
    },

    /**
     * Wishlist Management
     */
    addToWishlist: (productId: string) => {
        const wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
        if (!wishlist.includes(productId)) {
            wishlist.push(productId);
            localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
            console.log(`Added ${productId} to wishlist`);
            return true;
        }
        return false;
    },

    getWishlist: (): string[] => {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    }
};
