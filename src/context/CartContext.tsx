import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Product } from "@/data/mockData";
import { useToast } from "@/components/ui/use-toast";

export interface CartItem {
    product: Product;
    quantity: number;
    rentalDays?: number; // If rented
    rentalType?: "daily" | "weekly" | "monthly"; // If rented
    isRent: boolean;
    startDate?: Date;
    endDate?: Date;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    cartTotal: number;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const { toast } = useToast();

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem("cart");
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(items));
    }, [items]);

    const addToCart = (newItem: CartItem) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find(
                (item) => item.product.id === newItem.product.id && item.isRent === newItem.isRent
                // Note: For simplicity, we merge if product and mode (rent/buy) match.
                // In a real app, we might check rental dates too.
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    item.product.id === newItem.product.id && item.isRent === newItem.isRent
                        ? { ...item, quantity: item.quantity + newItem.quantity }
                        : item
                );
            }
            return [...currentItems, newItem];
        });

        toast({
            title: "Added to Cart",
            description: `${newItem.product.title} has been added.`,
        });
    };

    const removeFromCart = (productId: string) => {
        setItems((currentItems) => currentItems.filter((item) => item.product.id !== productId));
    };

    const clearCart = () => {
        setItems([]);
    };

    const cartTotal = items.reduce((total, item) => {
        let price = item.product.dailyRate; // Default base

        if (item.isRent) {
            // Calculate rent price based on duration * rate
            // This logic will be handled more precisely in checkout, 
            // but for now we assume total rent cost is passed or calculated here.
            // Wait, the item should store its *calculated* price per unit? 
            // Or we recalculate. Ideally, CartItem should probably store the 'unitPrice' for that configuration.
            // Let's refactor CartItem to include `pricePerUnit`.

            // For this MVP, let's assume specific logic:
            if (item.rentalType === 'weekly') price = Math.round(item.product.dailyRate * 7 * 0.8); // 20% off
            else if (item.rentalType === 'monthly') price = Math.round(item.product.dailyRate * 30 * 0.6); // 40% off
            else price = item.product.dailyRate * (item.rentalDays || 1);
        } else {
            // Buy Price (Mock: 10x daily rate for demo)
            price = item.product.dailyRate * 10;
        }

        return total + (price * item.quantity);
    }, 0);

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, cartTotal, cartCount }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
