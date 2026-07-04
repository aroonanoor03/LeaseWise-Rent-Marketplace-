import axios from 'axios';
import { Product, Lender, MOCK_PRODUCTS } from '@/data/mockData';

const BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to automatically include Authorization header
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle 401 errors (token expired)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid - clear auth data
            localStorage.removeItem('auth_token');
            localStorage.removeItem('current_user');
            localStorage.removeItem('user_role');
            delete api.defaults.headers.common['Authorization'];
            
            // Redirect to login if not already there
            if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export const productService = {
    getAll: async (): Promise<Product[]> => {
        try {
            const response = await api.get('/listings/');
            return response.data.map((item: any) => {
                // Get image from image field or images array
                let imageUrl = item.image;
                if (!imageUrl && item.images && item.images.length > 0) {
                    imageUrl = item.images[0];
                }
                // If image is a relative path, convert to full URL
                if (imageUrl && imageUrl.startsWith('/media/')) {
                    imageUrl = `http://localhost:8000${imageUrl}`;
                }
                return {
                    ...item,
                    image: imageUrl || null,
                    // Map category_name to category and subcategory_name to subcategory
                    category: item.category_name || item.category || '',
                    subcategory: item.subcategory_name || item.subcategory || ''
                };
            });
        } catch (error) {
            console.warn("Backend unavailable, using mock data");
            return MOCK_PRODUCTS;
        }
    },

    getById: async (id: string): Promise<Product> => {
        const response = await api.get(`/listings/${id}/`);
        const data = response.data;

        // Get image from image field or images array
        let imageUrl = data.image;
        if (!imageUrl && data.images && data.images.length > 0) {
            imageUrl = data.images[0];
        }
        // If image is a relative path, convert to full URL
        if (imageUrl && imageUrl.startsWith('/media/')) {
            imageUrl = `http://localhost:8000${imageUrl}`;
        }
        
        return {
            ...data,
            image: imageUrl || null,
            // Map category_name to category and subcategory_name to subcategory
            category: data.category_name || data.category || '',
            subcategory: data.subcategory_name || data.subcategory || ''
        };
    },

    create: async (product: Partial<Product>): Promise<Product> => {
        const response = await api.post('/listings/', product);
        return response.data;
    },

    // Helper to get lenders (since we don't have a dedicated endpoint yet, we might extract from products or mocking)
    // For now, let's keep it simple.
};

export interface CategoryResponse {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    children: {
        id: number;
        name: string;
        slug: string;
        image: string | null;
    }[];
}

export const categoryService = {
    getAll: async (): Promise<CategoryResponse[]> => {
        try {
            const response = await api.get('/categories/');
            return response.data;
        } catch (error) {
            console.error("Failed to fetch categories:", error);
            return [];
        }
    },
};

export default api;
