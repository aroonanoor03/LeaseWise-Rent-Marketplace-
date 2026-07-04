import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Pricing() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl animate-fade-in">
            <h1 className="text-4xl font-bold mb-4 text-center">Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                No hidden fees. We believe in complete transparency so you can rent with confidence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <Card className="border-primary/20 shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-2xl text-primary">For Renters</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-bold text-lg mb-2">Rental Fees</h3>
                            <p className="text-muted-foreground">Flexible options to suit your needs:</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li><strong>Daily Rate:</strong> For short-term needs.</li>
                                <li><strong>Weekly Rate:</strong> ~15% discount for 7+ days.</li>
                                <li><strong>Monthly Rate:</strong> ~30% discount for 30+ days.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2">Security Deposits</h3>
                            <p className="text-muted-foreground text-sm">
                                A refundable deposit is held during the rental period. It is released back to you within <strong>48 hours</strong> of a successful return.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2">Service Fee</h3>
                            <p className="text-muted-foreground text-sm">
                                A small platform fee (5%) is applied to cover insurance coordination and 24/7 support.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-50">
                    <CardHeader>
                        <CardTitle className="text-2xl">Penalties & Fees</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-bold text-lg mb-2 text-red-600">Late Return</h3>
                            <p className="text-muted-foreground text-sm">
                                Items returned after the deadline are charged the daily rate + a <strong>20% late penalty</strong> for each additional day.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2 text-red-600">Damage & Loss</h3>
                            <p className="text-muted-foreground text-sm">
                                Repair costs will be deducted from the security deposit. If the cost exceeds the deposit, the renter is liable for the difference.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Promotions & Discounts</h2>
                <div className="flex flex-col md:flex-row justify-center gap-8">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-600 w-5 h-5" />
                        <span>First-time User Discount (10% OFF)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-600 w-5 h-5" />
                        <span>Seasonal Holiday Deals</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-600 w-5 h-5" />
                        <span>Long-term Rental Savings</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
