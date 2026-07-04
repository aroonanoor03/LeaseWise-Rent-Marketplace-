import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { verificationService, VerificationResult } from "@/services/verificationService";
import { logisticsService } from "@/services/logisticsService";
import { pricingService, PriceBreakdown } from "@/services/pricingService";
import { communityService } from "@/services/communityService";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { Loader2, ShieldCheck, Truck, Banknote, Users } from "lucide-react";

export default function ArchitectureDemo() {
    // --- 1. Trust & Safety State ---
    const [verifying, setVerifying] = useState(false);
    const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

    // --- 2. Logistics State ---
    const [distance, setDistance] = useState<number | null>(null);
    const [deliveryFee, setDeliveryFee] = useState<number | null>(null);

    // --- 3. Smart Pricing State ---
    const [days, setDays] = useState(3);
    const [isWeekend, setIsWeekend] = useState(false);
    const [addInsurance, setAddInsurance] = useState(false);
    const [addDelivery, setAddDelivery] = useState(false);

    const demoProduct = MOCK_PRODUCTS[0]; // Camera
    const priceBreakdown: PriceBreakdown = pricingService.calculateTotal(
        demoProduct,
        days,
        isWeekend,
        addInsurance,
        addDelivery && distance ? distance : 0
    );

    // --- 1. Trust & Safety Handler ---
    const handleVerify = async () => {
        setVerifying(true);
        setVerificationResult(null);
        const result = await verificationService.verifyIdentity("user_demo", "mock_image_data");
        setVerificationResult(result);
        setVerifying(false);
    };

    // --- 2. Logistics Handler ---
    const handleCalculateLogistics = () => {
        // Mock calculation
        const dist = logisticsService.estimateDistance("Origin", "Dest");
        const fee = logisticsService.calculateDeliveryFee(dist);
        setDistance(dist);
        setDeliveryFee(fee);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Architecture Demo</h1>
                <p className="text-muted-foreground">
                    Interactive playground to verify underlying system services: Trust, Logistics, Smart Pricing, and Community.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* 1. TRUST & SAFETY */}
                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldCheck className="text-blue-500" /> Trust & Safety</CardTitle>
                        <CardDescription>AI Identity Verification & Insurance Eligibility</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <span>User: <strong>Demo User</strong></span>
                            <Button onClick={handleVerify} disabled={verifying}>
                                {verifying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {verifying ? "Verifying..." : "Verify Identity"}
                            </Button>
                        </div>
                        {verificationResult && (
                            <div className="p-4 border rounded-lg bg-green-50 animate-fade-in">
                                <div className="flex items-center gap-2 font-semibold text-green-700 mb-2">
                                    <ShieldCheck className="w-5 h-5" /> Verified Successfully
                                </div>
                                <p className="text-sm text-green-800 mb-2">{verificationResult.message}</p>
                                <div className="flex gap-2">
                                    {verificationResult.badges.map(b => (
                                        <Badge key={b} variant="outline" className="bg-white border-green-200 text-green-700">{b}</Badge>
                                    ))}
                                </div>
                                <div className="mt-2 text-xs text-muted-foreground">Confidence Score: {verificationResult.score * 100}%</div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* 2. LOGISTICS */}
                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Truck className="text-orange-500" /> Logistics Engine</CardTitle>
                        <CardDescription>Distance Estimation & Fee Calculation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Origin (Zip)</Label>
                                <Input placeholder="54000" />
                            </div>
                            <div className="space-y-2">
                                <Label>Destination (Zip)</Label>
                                <Input placeholder="44000" />
                            </div>
                        </div>
                        <Button onClick={handleCalculateLogistics} variant="secondary" className="w-full">
                            Calculate Distance & Fee
                        </Button>
                        {distance !== null && (
                            <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg text-orange-900 animate-fade-in">
                                <div className="text-center">
                                    <div className="text-2xl font-bold">{distance} km</div>
                                    <div className="text-xs uppercase tracking-wide opacity-70">Distance</div>
                                </div>
                                <div className="h-8 w-px bg-orange-200"></div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold">Rs. {deliveryFee}</div>
                                    <div className="text-xs uppercase tracking-wide opacity-70">Delivery Fee</div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* 3. SMART PRICING */}
                <Card className="border-l-4 border-l-green-500 md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Banknote className="text-green-500" /> Smart Pricing Engine</CardTitle>
                        <CardDescription>Real-time dynamic pricing based on context (Weekend, Insurance, Delivery)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Rental Duration</Label>
                                        <div className="text-xs text-muted-foreground">{days} Days</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button size="sm" variant="outline" onClick={() => setDays(d => Math.max(1, d - 1))}>-</Button>
                                        <span className="w-8 text-center">{days}</span>
                                        <Button size="sm" variant="outline" onClick={() => setDays(d => d + 1)}>+</Button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Weekend Rental?</Label>
                                        <div className="text-xs text-muted-foreground">Applies surge pricing</div>
                                    </div>
                                    <Switch checked={isWeekend} onCheckedChange={setIsWeekend} />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Add Damage Waiver?</Label>
                                        <div className="text-xs text-muted-foreground">Protects against damage</div>
                                    </div>
                                    <Switch checked={addInsurance} onCheckedChange={setAddInsurance} />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Include Delivery?</Label>
                                        <div className="text-xs text-muted-foreground">Requires Logistics Calc</div>
                                    </div>
                                    <Switch checked={addDelivery} onCheckedChange={setAddDelivery} disabled={distance === null} />
                                    {addDelivery && distance === null && <span className="text-xs text-red-500">Calc Distance first</span>}
                                </div>
                            </div>

                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                <h4 className="font-semibold mb-4 text-slate-700">Price Breakdown for: {demoProduct.title}</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-500">Base Rate ({days} days)</span>
                                        <span>Rs. {priceBreakdown.basePrice.toLocaleString()}</span>
                                    </div>
                                    {priceBreakdown.weekendSurcharge > 0 && (
                                        <div className="flex justify-between text-indigo-600">
                                            <span>Weekend Surcharge</span>
                                            <span>+ Rs. {priceBreakdown.weekendSurcharge.toLocaleString()}</span>
                                        </div>
                                    )}
                                    {priceBreakdown.insuranceFee > 0 && (
                                        <div className="flex justify-between text-blue-600">
                                            <span>Damage Waiver</span>
                                            <span>+ Rs. {priceBreakdown.insuranceFee.toLocaleString()}</span>
                                        </div>
                                    )}
                                    {priceBreakdown.deliveryFee > 0 && (
                                        <div className="flex justify-between text-orange-600">
                                            <span>Delivery Fee</span>
                                            <span>+ Rs. {priceBreakdown.deliveryFee.toLocaleString()}</span>
                                        </div>
                                    )}
                                    <Separator className="my-2" />
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>Rs. {priceBreakdown.total.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 4. COMMUNITY */}
                <Card className="border-l-4 border-l-purple-500 md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Users className="text-purple-500" /> Community & Kits</CardTitle>
                        <CardDescription>Curated Bundles and Wishlist Integration</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                            {communityService.getCuratedKits().map(kit => (
                                <div key={kit.id} className="border rounded-lg overflow-hidden flex">
                                    <img src={kit.image} alt={kit.title} className="w-1/3 object-cover h-32" />
                                    <div className="p-4 flex flex-col justify-center w-2/3">
                                        <h4 className="font-semibold line-clamp-1">{kit.title}</h4>
                                        <div className="flex items-center gap-2 text-muted-foreground text-xs mt-1 mb-2">
                                            <span>{kit.productIds.length} Items</span>
                                            <span>•</span>
                                            <span className="line-through">Rs. {kit.totalRate}</span>
                                            <span className="font-bold text-purple-600">Rs. {kit.discountedRate}</span>
                                        </div>
                                        <Button size="sm" variant="outline" className="w-full">View Bundle</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
