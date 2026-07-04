import { Product } from "@/data/mockData";
import { verificationService } from "./verificationService";
import { logisticsService } from "./logisticsService";

/**
 * Pricing Service (Smart Pricing)
 * Handles dynamic price calculations including weekend logic, insurance, and delivery.
 */

export interface PriceBreakdown {
    basePrice: number;
    days: number;
    weekendSurcharge: number;
    insuranceFee: number;
    deliveryFee: number;
    total: number;
}

export const pricingService = {
    /**
     * Calculates the total cost for a rental period.
     */
    calculateTotal: (
        product: Product,
        days: number,
        isWeekend: boolean,
        addInsurance: boolean,
        deliveryDistanceKm?: number
    ): PriceBreakdown => {
        let baseRate = product.dailyRate;
        let weekendSurcharge = 0;

        // Smart Pricing (Dynamic): If weekend logic applies, use higher rate
        if (isWeekend && product.weekendRate) {
            weekendSurcharge = (product.weekendRate - product.dailyRate) * days;
        }

        const basePrice = baseRate * days;

        // Insurance
        let insuranceFee = 0;
        if (addInsurance && product.insuranceAvailable) {
            const { premium } = verificationService.checkInsuranceEligibility(product.dailyRate);
            insuranceFee = premium * days;
        }

        // Logistics
        let deliveryFee = 0;
        if (deliveryDistanceKm && product.deliveryAvailable) {
            deliveryFee = logisticsService.calculateDeliveryFee(deliveryDistanceKm);
        }

        return {
            basePrice,
            days,
            weekendSurcharge,
            insuranceFee,
            deliveryFee,
            total: basePrice + weekendSurcharge + insuranceFee + deliveryFee
        };
    }
};
