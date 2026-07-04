import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Truck, Package, CreditCard, Banknote, Wallet } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { orderService } from "@/services/orderService";

export default function Checkout() {
    const { items, cartTotal, clearCart } = useCart();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
    const [paymentMethod, setPaymentMethod] = useState<"cod" | "card" | "wallet">("cod");

    if (items.length === 0) {
        return <div className="p-20 text-center">Your cart is empty.</div>;
    }

    // Calculations
    const subtotal = cartTotal;
    const totalDeposit = items.reduce((acc, item) => item.isRent ? acc + (item.product.securityDeposit * item.quantity) : acc, 0);
    const deliveryFee = deliveryMethod === "delivery" ? 500 : 0;
    const total = subtotal + totalDeposit + deliveryFee;



    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        // Calculate return date (mock: 7 days from now)
        const returnDate = new Date();
        returnDate.setDate(returnDate.getDate() + 7);
        const returnDateString = returnDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        // Create Order
        const newOrder = await orderService.createOrder({
            total: total,
            items: items.map(item => item.product.title),
            returnDate: returnDateString
        });

        toast({
            title: "Order Placed Successfully!",
            description: `Order #${newOrder.id} has been confirmed.`,
        });

        clearCart();

        // Redirect to Orders page to show the new order
        setTimeout(() => navigate("/rentals"), 1000);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* LEFT COLUMN: Forms */}
                <div className="lg:col-span-2 space-y-8">

                    {/* 1. Delivery Options */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pickup / Delivery</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup defaultValue="delivery" value={deliveryMethod} onValueChange={(v: any) => setDeliveryMethod(v)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <RadioGroupItem value="pickup" id="pickup" className="peer sr-only" />
                                    <Label
                                        htmlFor="pickup"
                                        className="flex flex-col items-start justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                    >
                                        <Package className="mb-3 h-6 w-6 text-orange-500" />
                                        <span className="font-semibold text-lg">Self Pickup</span>
                                        <span className="text-sm text-green-600 font-medium">Free</span>
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="delivery" id="delivery" className="peer sr-only" />
                                    <Label
                                        htmlFor="delivery"
                                        className="flex flex-col items-start justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                    >
                                        <Truck className="mb-3 h-6 w-6 text-teal-500" />
                                        <span className="font-semibold text-lg">Home Delivery</span>
                                        <span className="text-sm text-slate-500">Rs. 500</span>
                                    </Label>
                                </div>
                            </RadioGroup>
                        </CardContent>
                    </Card>

                    {/* 2. Address Form */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Address</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Full Name</Label>
                                    <Input required placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Phone</Label>
                                    <Input required placeholder="0300-1234567" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Address</Label>
                                <Input required placeholder="House #, Street, Area" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>City</Label>
                                    <Input required placeholder="Lahore" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Postal Code</Label>
                                    <Input required placeholder="54000" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 3. Payment Method */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Method</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup defaultValue="cod" value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="space-y-3">
                                <div className="flex items-center space-x-2 border p-3 rounded-lg">
                                    <RadioGroupItem value="cod" id="cod" />
                                    <Label htmlFor="cod" className="flex items-center cursor-pointer flex-grow">
                                        <Banknote className="mr-2 h-4 w-4" /> Cash on Delivery
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 rounded-lg">
                                    <RadioGroupItem value="card" id="card" />
                                    <Label htmlFor="card" className="flex items-center cursor-pointer flex-grow">
                                        <CreditCard className="mr-2 h-4 w-4" /> Credit / Debit Card
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 rounded-lg">
                                    <RadioGroupItem value="wallet" id="wallet" />
                                    <Label htmlFor="wallet" className="flex items-center cursor-pointer flex-grow">
                                        <Wallet className="mr-2 h-4 w-4" /> Wallet / Online Payment
                                    </Label>
                                </div>
                            </RadioGroup>
                        </CardContent>
                    </Card>

                </div>

                {/* RIGHT COLUMN: Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-50 border rounded-xl p-6 sticky top-24">
                        <h2 className="font-bold text-xl mb-6">Order Summary</h2>
                        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                            {items.map((item, i) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span className="truncate w-2/3">{item.quantity}x {item.product.title}</span>
                                    <span>Rs. {(item.product.dailyRate * (item.rentalDays || 1) * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <Separator className="my-4" />

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">Rs. {subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Delivery Fee</span>
                                <span className="font-medium">Rs. {deliveryFee.toLocaleString()}</span>
                            </div>
                            {totalDeposit > 0 && (
                                <div className="flex justify-between text-orange-600">
                                    <span>Security Deposit</span>
                                    <span className="font-medium">Rs. {totalDeposit.toLocaleString()}</span>
                                </div>
                            )}
                            <Separator className="my-2" />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>Rs. {total.toLocaleString()}</span>
                            </div>
                        </div>

                        <Button type="submit" className="w-full mt-8 h-12 text-lg font-bold shadow-lg shadow-primary/20">
                            Place Order (Rs. {total.toLocaleString()})
                        </Button>
                    </div>
                </div>

            </form>
        </div>
    );
}
