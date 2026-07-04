import api from './api';

export interface UserActivityLog {
    user: string;
    action: 'LOGIN' | 'LOGOUT' | 'PASSWORD_CHANGE';
    timestamp: string;
    ip_address: string;
    is_success: boolean;
}

const LOG_STORAGE_KEY = 'user_activity_logs';
const TOKEN_KEY = 'auth_token';
// const REFRESH_TOKEN_KEY = 'refresh_token'; // Not used in mock
const USER_KEY = 'current_user';
const ROLE_KEY = 'user_role';

export const authService = {
    login: async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            console.log("Attempting real login for:", email);
            const response = await api.post('/auth/login/', { username: email, password });

            if (response.data.access) {
                localStorage.setItem(TOKEN_KEY, response.data.access);

                // Fetch Profile to get Role
                try {
                    api.defaults.headers.common['Authorization'] = `Bearer ${response.data.access}`;
                    const profileResp = await api.get('/auth/profile/');
                    const profile = profileResp.data;

                    localStorage.setItem(USER_KEY, profile.username || email);

                    // Force Admin Role for specific emails
                    if (email === 'admin@leasewise.pk' || email === 'aroonanoor@gmail.com') {
                        localStorage.setItem(ROLE_KEY, 'ADMIN');
                    } else {
                        localStorage.setItem(ROLE_KEY, profile.role || 'RENTER');
                    }
                } catch (e) {
                    console.warn("Could not fetch profile, using defaults.");
                    localStorage.setItem(USER_KEY, email);
                    if (email === 'admin@leasewise.pk' || email === 'aroonanoor@gmail.com') {
                        localStorage.setItem(ROLE_KEY, 'ADMIN');
                    } else {
                        localStorage.setItem(ROLE_KEY, 'RENTER');
                    }
                }

                return { success: true };
            }
            return { success: false, error: "Invalid response from server" };
        } catch (error: any) {
            console.error("Login failed:", error);

            // Provide more specific error messages
            if (error.response) {
                // Server responded with error status
                const status = error.response.status;
                const data = error.response.data;

                if (status === 401) {
                    return { success: false, error: "Invalid email or password" };
                } else if (status === 400) {
                    const detail = data.detail || data.error || data.message || "Invalid request";
                    return { success: false, error: detail };
                } else if (status >= 500) {
                    return { success: false, error: "Server error. Please try again later." };
                } else {
                    return { success: false, error: data.detail || data.error || data.message || "Login failed" };
                }
            } else if (error.request) {
                // Request was made but no response received
                return { success: false, error: "Unable to connect to server. Please check your connection." };
            } else {
                // Something else happened
                return { success: false, error: error.message || "An unexpected error occurred" };
            }
        }
    },

    register: async (data: any): Promise<boolean> => {
        try {
            // Adapt data for backend
            const payload = {
                username: data.username || data.email.split('@')[0] + Math.floor(Math.random() * 1000),
                email: data.email,
                password: data.password,
                role: 'RENTER'
            };

            await api.post('/auth/register/', payload);
            return true;
        } catch (error) {
            console.error("Registration failed:", error);
            throw error;
        }
    },

    getProfile: async () => {
        const response = await api.get('/auth/profile/');
        return response.data;
    },

    updateProfile: async (formDataPayload: FormData) => {
        const response = await api.patch('/auth/profile/', formDataPayload, {
            headers: {
                'Content-Type': undefined
            }
        });
        return response.data;
    },

    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(ROLE_KEY);
        delete api.defaults.headers.common['Authorization'];
        window.location.href = '/login';
    },

    isAuthenticated: () => {
        return !!localStorage.getItem(TOKEN_KEY);
    },

    getCurrentUser: () => {
        return localStorage.getItem(USER_KEY);
    },

    getUserRole: (): 'ADMIN' | 'USER' | null => {
        return localStorage.getItem(ROLE_KEY) as 'ADMIN' | 'USER' | null;
    },

    isAdmin: (): boolean => {
        return localStorage.getItem(ROLE_KEY) === 'ADMIN';
    },

    getToken: () => localStorage.getItem(TOKEN_KEY),

    getLogs: (): UserActivityLog[] => {
        return JSON.parse(localStorage.getItem(LOG_STORAGE_KEY) || '[]');
    }
};
