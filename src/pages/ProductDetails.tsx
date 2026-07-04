import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { parseISO, addDays, format, differenceInDays } from "date-fns";
import { Product } from "@/data/mockData";
import { productService } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Truck, Star, Heart, Share2, AlertCircle, Clock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { DateRange, Matcher } from "react-day-picker";
import { orderService } from "@/services/orderService";

export default function ProductDetails() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState<string>("");
    const { addToCart } = useCart();

    // Rental State
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    const [totalRentPrice, setTotalRentPrice] = useState(0);
    const [calculatedDays, setCalculatedDays] = useState(0);

    // Availability State
    const [bookedRanges, setBookedRanges] = useState<Matcher[]>([]);
    const [pendingRanges, setPendingRanges] = useState<Matcher[]>([]);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            setLoading(true);
            try {
                // Fetch product from backend API
                const fetchedProduct = await productService.getById(id);
                setProduct(fetchedProduct);
                setActiveImage(fetchedProduct.image);
            } catch (error) {
                console.error("Failed to fetch product:", error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

        // Fetch Real Availability
        if (id) {
            orderService.getAvailability(id).then((data) => {
                const booked: Matcher[] = [];
                const pending: Matcher[] = [];

                data.forEach((item) => {
                    const range = {
                        from: parseISO(item.start_date),
                        to: parseISO(item.end_date)
                    };

                    if (item.status === 'PENDING') {
                        pending.push(range);
                    } else {
                        booked.push(range);
                    }
                });

                setBookedRanges(booked);
                setPendingRanges(pending);
            }).catch(err => console.error("Failed to fetch availability", err));
        }

    }, [id]);

    useEffect(() => {
        if (product && dateRange?.from && dateRange?.to) {
            const days = differenceInDays(dateRange.to, dateRange.from) + 1; // inclusive
            setCalculatedDays(days);
            setTotalRentPrice(days * product.dailyRate);
        } else {
            setCalculatedDays(0);
            setTotalRentPrice(0);
        }
    }, [dateRange, product]);

    if (loading) {
        return <div className="container mx-auto py-20 text-center">Loading product...</div>;
    }

    if (!product) {
        return <div className="container mx-auto py-20 text-center">Product not found.</div>;
    }

    const handleAddToCart = () => {
        if (!dateRange?.from || !dateRange?.to) return;

        addToCart({
            product,
            quantity: 1,
            isRent: true,
            rentalDays: calculatedDays,
            startDate: dateRange.from,
            endDate: dateRange.to
        });
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in">
            {/* Breadcrumb */}
            <div className="text-sm text-muted-foreground mb-6">
                <Link to="/" className="hover:text-primary">Home</Link> /
                <Link to={`/categories?category=${encodeURIComponent(product.category)}`} className="hover:text-primary ml-1">{product.category}</Link> /
                <span className="text-foreground ml-1">{product.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Left: Images */}
                <div className="space-y-4">
                    <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden border">
                        <img src={activeImage} alt={product.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {product.images?.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImage(img)}
                                className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${activeImage === img ? 'border-primary' : 'border-transparent'}`}
                            >
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}

                    </div>
                </div>

                {/* Right: Info & Actions */}
                <div>
                    <div className="flex justify-between items-start">
                        <div>
                            <Badge variant="secondary" className="mb-2">{product.subcategory}</Badge>
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">{product.title}</h1>
                            <div className="flex items-center gap-2 text-sm mb-4">
                                <div className="flex items-center text-yellow-500">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-semibold ml-1">{product.rating}</span>
                                </div>
                                <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
                                <span className="text-slate-300">|</span>
                                <span className="text-green-600 font-medium">In Stock</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="rounded-full"><Heart className="w-5 h-5" /></Button>
                            <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="w-5 h-5" /></Button>
                        </div>
                    </div>

                    <p className="text-slate-600 mb-8 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Rental Section */}
                    <div className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-xl border">
                                <h3 className="font-semibold mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-primary" /> Select Rental Dates
                                </h3>
                                <div className="flex flex-col md:flex-row gap-8">
                                    <div className="bg-white p-4 rounded-lg border shadow-sm">
                                        <Calendar
                                            mode="range"
                                            selected={dateRange}
                                            onSelect={setDateRange}
                                            className="rounded-md border"
                                            numberOfMonths={1}
                                            disabled={[
                                                { before: new Date() },
                                                ...bookedRanges
                                            ]}
                                            modifiers={{
                                                booked: bookedRanges,
                                                pending: pendingRanges
                                            }}
                                            modifiersStyles={{
                                                booked: { backgroundColor: '#fee2e2', color: '#dc2626', textDecoration: 'line-through' },
                                                pending: { backgroundColor: '#fef3c7', color: '#d97706' }
                                            }}
                                        />
                                        <div className="mt-3 flex gap-4 text-xs justify-center">
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-green-100 border border-green-300"></span> Available
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-yellow-100 border border-yellow-300"></span> Pending
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-red-100 border border-red-300"></span> Booked
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1 space-y-6">
                                        <div className="p-4 bg-white rounded-lg border shadow-sm space-y-3">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Daily Rate</span>
                                                <span className="font-medium">Rs. {product.dailyRate.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Duration</span>
                                                <span className="font-medium">{calculatedDays} Days</span>
                                            </div>
                                            <Separator />
                                            <div className="flex justify-between text-lg font-bold text-primary">
                                                <span>Total Rent</span>
                                                <span>Rs. {totalRentPrice.toLocaleString()}</span>
                                            </div>
                                        </div>

                                        {dateRange?.from && dateRange?.to ? (
                                            <div className="text-sm bg-blue-50 text-blue-700 p-3 rounded-md border border-blue-200">
                                                <strong>Schedule:</strong> {format(dateRange.from, "MMM dd")} - {format(dateRange.to, "MMM dd, yyyy")}
                                            </div>
                                        ) : (
                                            <div className="text-sm bg-yellow-50 text-yellow-700 p-3 rounded-md border border-yellow-200">
                                                Please select a pickup and return date.
                                            </div>
                                        )}

                                        <Button
                                            size="lg"
                                            className="w-full text-lg h-12"
                                            onClick={handleAddToCart}
                                            disabled={!dateRange?.from || !dateRange?.to}
                                        >
                                            Rent Now
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <Alert className="bg-orange-50 border-orange-200 text-orange-800">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Security Deposit</AlertTitle>
                                <AlertDescription>
                                    A refundable deposit of <strong>Rs. {(product.securityDeposit || 0).toLocaleString()}</strong> is required.
                                </AlertDescription>
                            </Alert>

                            <div className="flex gap-4 items-center p-4 bg-slate-50 rounded-lg border text-sm text-slate-600">
                                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-green-600" /> Damage Protection</div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-blue-600" /> Delivery or Pickup</div>
                            </div>
                    </div>

                    {/* Specs */}
                    <div className="mt-8 pt-8 border-t">
                        <h3 className="font-semibold mb-4">Product Specifications</h3>
                        <div className="grid grid-cols-2 gap-y-2 text-sm">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} className="flex">
                                    <span className="w-1/3 text-muted-foreground">{key}:</span>
                                    <span className="w-2/3 font-medium">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
