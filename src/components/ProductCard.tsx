import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/data/mockData";

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden bg-secondary/10 relative">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                            // Fallback to placeholder if image fails to load
                            (e.target as HTMLImageElement).src = `https://placehold.co/600x400?text=${encodeURIComponent(product.title)}`;
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary/20">
                        <div className="text-center p-4">
                            <div className="text-4xl mb-2">📷</div>
                            <p className="text-xs text-muted-foreground">{product.title}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-foreground line-clamp-1" title={product.title}>
                        {product.title}
                    </h3>
                    <div className="flex items-baseline text-primary font-bold whitespace-nowrap ml-2">
                        Rs. {product.dailyRate.toLocaleString()}
                        <span className="text-xs text-muted-foreground font-normal ml-0.5">/day</span>
                    </div>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
                    {product.description}
                </p>

                <Link to={`/product/${product.id}`} className="w-full mt-auto">
                    <Button variant="outline" className="w-full group/btn hover:bg-primary hover:text-primary-foreground border-primary/20">
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
