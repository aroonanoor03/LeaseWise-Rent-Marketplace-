import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const wishlistItems = [
    { id: 1, title: "Sony A7III Body Only", price: 3500, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000", available: true },
    { id: 2, title: "DJI Mavic Air 2", price: 2800, image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=1000", available: false },
    { id: 3, title: "GoPro Hero 11 Black", price: 1200, image: "https://images.unsplash.com/photo-1564466199408-5a5dd8f11a5d?auto=format&fit=crop&q=80&w=1000", available: true },
];

const UserWishlist = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-heading text-neutral-900">My Wishlist</h1>
                <p className="text-neutral-500">Saved items you want to rent later.</p>
            </div>

            {wishlistItems.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-lg">
                    <Heart className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">Your wishlist is empty</h3>
                    <p className="text-slate-500 mb-6">Explore our catalog and find gear you love.</p>
                    <Link to="/categories">
                        <Button>Browse Products</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {wishlistItems.map((item) => (
                        <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="relative aspect-square bg-slate-100 overflow-hidden">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-2 right-2">
                                    <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm text-red-500 hover:text-red-600 hover:bg-white">
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                                {!item.available && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <Badge variant="secondary" className="bg-white/90 text-slate-900 font-bold">Currently Rented</Badge>
                                    </div>
                                )}
                            </div>
                            <CardContent className="p-4">
                                <h3 className="font-semibold text-slate-900 line-clamp-1 mb-1">{item.title}</h3>
                                <p className="text-primary font-bold">Rs. {item.price} <span className="text-slate-400 font-normal text-xs">/day</span></p>

                                <Button className="w-full mt-4 gap-2" disabled={!item.available}>
                                    <ShoppingCart size={16} /> {item.available ? "Rent Now" : "Notify Me"}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserWishlist;
