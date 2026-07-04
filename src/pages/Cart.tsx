import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Trash2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Cart() {
    const { items, removeFromCart, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 text-center animate-fade-in">
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                        <Trash2 className="w-10 h-10 text-slate-400" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold mb-4 font-heading">Your Cart is Empty</h2>
                <p className="text-muted-foreground mb-8 text-lg max-w-md mx-auto">
                    Looks like you haven't added any gear yet. Explore our categories to find what you need.
                </p>
                <Link to="/categories">
                    <Button size="lg" className="px-8">Start Browsing</Button>
                </Link>
            </div>
        );
    }

    // Calculate Breakdown
    const subtotal = cartTotal;
    const totalDeposit = items.reduce((acc, item) => item.isRent ? acc + (item.product.securityDeposit * item.quantity) : acc, 0);
    const finalTotal = subtotal + totalDeposit;

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item, index) => (
                        <div key={`${item.product.id}-${index}`} className="flex gap-4 border p-4 rounded-xl bg-card">
                            <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                                <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                            </div>

                            <div className="flex-grow flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                                            <Link to={`/product/${item.product.id}`}>{item.product.title}</Link>
                                        </h3>
                                        <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-red-500">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div className="text-sm text-muted-foreground mt-1">
                                        {item.isRent ? (
                                            <span className="inline-flex items-center gap-2">
                                                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-bold uppercase">Rental</span>
                                                <span>{item.rentalType ? `Per ${item.rentalType}` : 'Custom'} • {item.rentalDays} Days</span>
                                            </span>
                                        ) : (
                                            <span className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded text-xs font-bold uppercase">Buy</span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-between items-end mt-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        Qty: <span className="font-semibold text-foreground">{item.quantity}</span>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-lg">
                                            {item.isRent
                                                ? `Rs. ${(item.product.dailyRate * (item.rentalDays || 1) * item.quantity).toLocaleString()}` // Simplified
                                                : `Rs. ${(item.product.dailyRate * 12 * item.quantity).toLocaleString()}`
                                            }
                                        </div>
                                        {item.isRent && (
                                            <div className="text-xs text-muted-foreground">+ Depth: Rs. {item.product.securityDeposit.toLocaleString()}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={clearCart}>
                        Clear Cart
                    </Button>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-50 border rounded-xl p-6 sticky top-24">
                        <h2 className="font-bold text-xl mb-6">Order Summary</h2>

                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">Rs. {subtotal.toLocaleString()}</span>
                            </div>
                            {totalDeposit > 0 && (
                                <div className="flex justify-between text-orange-600">
                                    <span>Security Deposit (Refundable)</span>
                                    <span className="font-medium">Rs. {totalDeposit.toLocaleString()}</span>
                                </div>
                            )}
                            <Separator />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>Rs. {finalTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <Link to="/checkout">
                            <Button className="w-full mt-8 h-12 text-lg shadow-lg shadow-primary/20">
                                Proceed to Checkout <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
