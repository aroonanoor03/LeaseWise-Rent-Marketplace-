import { useEffect, useState } from "react";
import { Heart, MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Link } from "react-router-dom";
import { Product } from "@/data/mockData";
import { productService } from "@/services/api";

const FeaturedItemsSection = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const data = await productService.getAll();
                setProducts(data.slice(0, 4));
            } catch (error) {
                console.error("Failed to fetch featured:", error);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <section id="featured" className="py-20 relative">
            {/* Background Gradient Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pastel-pink/20 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
                            Featured <span className="text-primary">Rentals</span>
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Top-rated items available near you
                        </p>
                    </div>
                    <Button variant="outline" className="hidden md:flex gap-2 rounded-full border-primary/20 hover:border-primary hover:bg-primary/5">
                        View All <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((item, index) => (
                        <Link to={`/product/${item.id}`} key={index} className="block">
                            <div
                                className="group relative rounded-[1.5rem] overflow-hidden h-[420px] shadow-sm hover:shadow-xl transition-all duration-300 bg-card border border-border"
                            >
                                {/* Image Area */}
                                <div className="h-full w-full relative">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://placehold.co/600x400?text=${encodeURIComponent(item.title)}`;
                                        }}
                                    />

                                    {/* Overlay Gradient for readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-70 transition-opacity" />

                                    {/* Top Badges */}
                                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                                        <div className="bg-white/90 backdrop-blur-md text-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                                            Rs. {item.dailyRate}/day
                                        </div>
                                        <button className="p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-red-500 transition-colors">
                                            <Heart className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Content Overlay - Anchored to bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 text-white">
                                    <div className="flex justify-between items-start gap-4 mb-2">
                                        <h3 className="font-heading font-semibold text-xl leading-tight line-clamp-2 text-white group-hover:text-primary transition-colors">
                                            {item.title}
                                        </h3>
                                        <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md shrink-0 border border-white/10">
                                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                            <span className="text-xs font-bold text-yellow-100">{item.rating}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center text-sm text-gray-300 mb-4">
                                        <MapPin className="w-3.5 h-3.5 mr-1.5 text-primary" />
                                        {item.location}
                                    </div>

                                    {/* Hover Action (Optional: Slide up or just appear) */}
                                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 overflow-hidden transition-all duration-300">
                                        <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-2">
                                            Rent Now
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Button variant="outline" className="w-full rounded-full">
                        View All Rentals
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedItemsSection;
