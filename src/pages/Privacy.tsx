import { Separator } from "@/components/ui/separator";

export default function Privacy() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl animate-fade-in">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">Your privacy is important to us. This policy explains how we handle your data.</p>

            <div className="space-y-8 prose dark:prose-invert max-w-none">
                <section>
                    <h2 className="text-2xl font-semibold mb-3">1. Information Collected</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Personal Information:</strong> Name, email address, phone number, and government ID (for verification).</li>
                        <li><strong>Payment Information:</strong> Credit/debit card details, bank account info (handled securely by our payment processor).</li>
                        <li><strong>Usage Data:</strong> Pages visited, clicks, IP address, and device information to help us improve the app.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">2. How Information is Used</h2>
                    <p>We use your data strictly to:</p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li>Process rentals, bookings, and payments.</li>
                        <li>Verify identities to maintain a safe marketplace.</li>
                        <li>Improve platform functionality and user experience.</li>
                        <li>Send relevant marketing communications (only with your consent).</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">3. Data Sharing</h2>
                    <p>We do not sell your personal data. We may share data only with:</p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li><strong>Trusted Third Parties:</strong> Payment processors (e.g., Stripe, Easypaisa), Identity verification services, and Insurance providers.</li>
                        <li><strong>Legal Authorities:</strong> If required by law or to protect against fraud and illegal activities.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">4. Data Security</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>All sensitive data is encrypted using industry-standard protocols (SSL/TLS).</li>
                        <li>Payment information is tokenized and never stored directly on our servers.</li>
                        <li>We regularly audit our systems for security vulnerabilities.</li>
                    </ul>
                </section>

                <Separator />

                <section>
                    <h2 className="text-2xl font-semibold mb-3">5. User Rights</h2>
                    <p>You have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li>Access, update, or correct your personal information via your Account Settings.</li>
                        <li>Request deletion of your account and data (subject to legal retention periods).</li>
                        <li>Opt-out of marketing emails at any time.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
