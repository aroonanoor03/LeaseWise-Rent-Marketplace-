import { Separator } from "@/components/ui/separator";

export default function Terms() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl animate-fade-in">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last Updated: December 2024</p>

            <div className="space-y-8 prose dark:prose-invert max-w-none">
                <section>
                    <h2 className="text-2xl font-semibold mb-3">1. Account & Registration</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Users must create an account to list or rent items.</li>
                        <li>You must provide accurate, up-to-date information.</li>
                        <li>Users must be at least 18 years old to use the platform.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">2. User Responsibilities</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Safety:</strong> Users agree to use the platform safely and legally.</li>
                        <li><strong>Accuracy:</strong> Owners must provide accurate descriptions and photos of their items.</li>
                        <li><strong>Respect:</strong> All communication between users must be professional and respectful. Harassment is strictly prohibited.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">3. Rental Process</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Bookings:</strong> Rentals are confirmed only after payment is processed.</li>
                        <li><strong>Cancellations:</strong> Cancellations made within 24 hours of the rental start time may incur a fee.</li>
                        <li><strong>Payments:</strong> Renters agree to pay the listed rental fee, security deposit, and any applicable platform fees.</li>
                        <li><strong>Late Fees:</strong> Items returned past the agreed time will be charged a late fee equivalent to the daily rate plus a penalty.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">4. Ownership & Intellectual Property</h2>
                    <p>Users retain full ownership of the physical items they list. However, by uploading photos and descriptions, you grant LeaseWise a license to use this content for platform marketing and promotion.</p>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">5. Prohibited Activities</h2>
                    <p>The following are strictly forbidden:</p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li>Listing illegal, dangerous, or stolen items.</li>
                        <li>Attempting to circumvent platform fees by taking transactions off-platform.</li>
                        <li>Fraudulent activities or misrepresentation of identity.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">6. Limitation of Liability</h2>
                    <p>LeaseWise connects renters and owners but does not own the inventory. We are not liable for:</p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li>Damage, loss, or theft of items during the rental period.</li>
                        <li>Personal injury or accidents resulting from the use of rented items.</li>
                    </ul>
                    <p className="mt-2 text-sm text-muted-foreground">We strongly encourage users to opt for our Insurance Protection Plan for added peace of mind.</p>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">7. Termination</h2>
                    <p>LeaseWise reserves the right to suspend or terminate accounts that violate these Terms, engage in fraudulent activity, or receive repeated negative feedback.</p>
                </section>
            </div>
        </div>
    );
}
