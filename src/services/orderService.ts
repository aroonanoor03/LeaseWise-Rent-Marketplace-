import api from './api';

export interface OrderItem {
    id: string;
    title: string;
    quantity: number;
    price: number;
}

export interface Order {
    id: string;
    date: string;
    total: number;
    status: 'Active Rental' | 'Completed' | 'Pending';
    items: string[]; // Storing titles for simple display
    returnDate: string;
}

const ORDERS_STORAGE_KEY = 'leasewise_orders';

export const orderService = {
    getAvailability: async (listingId: string | number): Promise<any[]> => {
        // Keeping existing mock logic or API call
        try {
            const response = await api.get(`/orders/availability/${listingId}/`);
            return response.data;
        } catch (error) {
            console.warn("Availability fetch failed, returning empty", error);
            return [];
        }
    },

    createOrder: async (orderData: Omit<Order, 'id' | 'date' | 'status'>): Promise<Order> => {
        const newOrder: Order = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            status: 'Active Rental',
            ...orderData
        };

        const existingOrders = orderService.getOrders();
        const updatedOrders = [newOrder, ...existingOrders];
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));

        return newOrder;
    },

    getOrders: (): Order[] => {
        const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (!stored) return [];
        try {
            return JSON.parse(stored);
        } catch (e) {
            return [];
        }
    }
};

