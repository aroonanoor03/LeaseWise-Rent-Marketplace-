/**
 * Trust & Safety Service
 * Handles user verification and insurance logic.
 */

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface VerificationResult {
    success: boolean;
    score: number;
    message: string;
    badges: string[];
}

export const verificationService = {
    /**
     * Simulates AI Verification of a user's identity document.
     */
    verifyIdentity: async (userId: string, documentImage: string): Promise<VerificationResult> => {
        console.log(`Verifying identity for user: ${userId}`);
        await delay(2000); // Simulate API call

        // Mock Logic: If documentImage is present, assume success
        if (documentImage) {
            return {
                success: true,
                score: 0.98,
                message: "Identity verified successfully via AI Analysis.",
                badges: ["Verified ID", "Background Check Cleared"]
            };
        }

        return {
            success: false,
            score: 0.0,
            message: "Verification failed. Image unclear.",
            badges: []
        };
    },

    /**
     * Checks if a product is eligible for Damage Waiver Insurance.
     */
    checkInsuranceEligibility: (productPrice: number): { eligible: boolean; premium: number } => {
        // Mock Logic: Items with daily rate > 1000 are eligible
        if (productPrice > 1000) {
            // Premium is 10% of daily rate
            return { eligible: true, premium: Math.round(productPrice * 0.1) };
        }
        return { eligible: false, premium: 0 };
    }
};
