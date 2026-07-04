/**
 * Logistics Service
 * Handles delivery calculations and mock distance estimation.
 */

export const logisticsService = {
    /**
     * Mock distance calculator between two locations (e.g., zip codes or city names).
     * Returns distance in Kilometers.
     */
    estimateDistance: (origin: string, destination: string): number => {
        // Mock Logic: Return a random distance between 5 and 50 km for demo purposes
        // In a real app, this would use Google Maps API
        console.log(`Calculating distance from ${origin} to ${destination}`);
        return Math.floor(Math.random() * 45) + 5;
    },

    /**
     * Calculates delivery fee based on distance.
     * Base fee + per km charge.
     */
    calculateDeliveryFee: (distanceKm: number): number => {
        const BASE_FEE = 500; // PKR
        const RATE_PER_KM = 50; // PKR

        return BASE_FEE + (distanceKm * RATE_PER_KM);
    }
};
