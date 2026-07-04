import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/data/mockData";
import { productService } from "@/services/api";
import ProductCard from "@/components/ProductCard";

const TrendingProducts = () => {
    const [trendingItems, setTrendingItems] = useState<Product[]>([]);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                const products = await productService.getAll();
                setTrendingItems(products.slice(0, 8)); // Just take first 8 for now
            } catch (error) {
                console.error("Failed to fetch trending products:", error);
            }
        };
        fetchTrending();
    }, []);

    return (
        <section className="py-12 bg-background min-h-[80vh]">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                        Trending Products
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trendingItems.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingProducts;
