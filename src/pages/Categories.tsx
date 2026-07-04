import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Product } from "@/data/mockData";
import { productService, categoryService, CategoryResponse } from "@/services/api";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Filter, ChevronDown, ChevronRight } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const Categories = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get("q")?.toLowerCase() || "";
    const locationQuery = searchParams.get("location")?.toLowerCase() || "";
    const categoryQuery = searchParams.get("category")?.toLowerCase() || "";

    // Category State
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [categoryHierarchy, setCategoryHierarchy] = useState<Record<string, string[]>>({});
    const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

    // State for selected subcategories (e.g. "Cameras > Vintage")
    // Storing as "Category:Subcategory" strings for uniqueness
    const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);

    // Products State
    const [allProducts, setAllProducts] = useState<Product[]>([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Fetch categories from backend
                const categoriesData = await categoryService.getAll();
                setCategories(categoriesData);

                // Build category hierarchy
                const hierarchy: Record<string, string[]> = {};
                categoriesData.forEach(cat => {
                    hierarchy[cat.name] = cat.children.map(child => child.name);
                });
                setCategoryHierarchy(hierarchy);
                setExpandedCategories(Object.keys(hierarchy));

                // Fetch products from backend
                const products = await productService.getAll();
                setAllProducts(products);
            } catch (error) {
                console.error("Failed to fetch data:", error);
            }
        };
        loadData();
    }, []);



    const toggleCategoryExpand = (category: string) => {
        setExpandedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleSubcategoryChange = (mainCategory: string, subCategory: string) => {
        const key = `${mainCategory}:${subCategory}`;
        setSelectedSubcategories(prev =>
            prev.includes(key)
                ? prev.filter(k => k !== key)
                : [...prev, key]
        );
    };

    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => {
            // Category Filter
            let categoryMatch = true;
            if (selectedSubcategories.length > 0) {
                const productSubcategory = product.subcategory || '';
                categoryMatch = selectedSubcategories.some(selectedKey => {
                    const [selectedCategory, selectedSubcategory] = selectedKey.split(':');
                    return product.category === selectedCategory && 
                           (productSubcategory === selectedSubcategory || 
                            (productSubcategory === '' && selectedSubcategory === ''));
                });
            } else if (categoryQuery) {
                categoryMatch = product.category?.toLowerCase() === categoryQuery;
            }

            // Search Filter
            let searchMatch = true;
            if (searchQuery) {
                searchMatch =
                    product.title.toLowerCase().includes(searchQuery) ||
                    product.description.toLowerCase().includes(searchQuery) ||
                    product.category.toLowerCase().includes(searchQuery) ||
                    product.subcategory.toLowerCase().includes(searchQuery);
            }

            // Location Filter
            let locationMatch = true;
            if (locationQuery) {
                locationMatch = product.location.toLowerCase().includes(locationQuery);
            }

            return categoryMatch && searchMatch && locationMatch;
        });
    }, [selectedSubcategories, searchQuery, locationQuery, categoryQuery, allProducts]);

    const FilterContent = () => (
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold mb-4 text-lg">Department</h3>
                <div className="space-y-1">
                    {Object.entries(categoryHierarchy).map(([mainCategory, subCategories]) => (
                        <Collapsible
                            key={mainCategory}
                            open={expandedCategories.includes(mainCategory)}
                            className="space-y-1"
                        >
                            <div className="flex items-center justify-between group">
                                <Label className="text-base font-semibold cursor-pointer hover:text-primary transition-colors flex-grow" onClick={() => toggleCategoryExpand(mainCategory)}>
                                    {mainCategory}
                                </Label>
                                <CollapsibleTrigger asChild onClick={() => toggleCategoryExpand(mainCategory)}>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                        {expandedCategories.includes(mainCategory) ? (
                                            <ChevronDown className="h-4 w-4" />
                                        ) : (
                                            <ChevronRight className="h-4 w-4" />
                                        )}
                                        <span className="sr-only">Toggle {mainCategory}</span>
                                    </Button>
                                </CollapsibleTrigger>
                            </div>

                            <CollapsibleContent className="pl-4 space-y-2 animate-slide-down">
                                {subCategories.map((sub) => {
                                    const key = `${mainCategory}:${sub}`;
                                    const isSelected = selectedSubcategories.includes(key);
                                    return (
                                        <div key={sub} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={`cat-${key}`}
                                                checked={isSelected}
                                                onCheckedChange={() => handleSubcategoryChange(mainCategory, sub)}
                                            />
                                            <Label
                                                htmlFor={`cat-${key}`}
                                                className={cn(
                                                    "text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-normal hover:text-primary transition-colors",
                                                    isSelected && "font-medium text-primary"
                                                )}
                                            >
                                                {sub}
                                            </Label>
                                        </div>
                                    );
                                })}
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                </div>
            </div>


        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Mobile Filter Trigger */}
                <div className="md:hidden flex justify-between items-center mb-4 sticky top-16 z-20 bg-background/95 backdrop-blur py-2 border-b">
                    <h1 className="text-xl font-bold">All Products</h1>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Filter className="h-4 w-4" /> Filter By
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                            <SheetHeader>
                                <SheetTitle className="text-left">Filters</SheetTitle>
                            </SheetHeader>
                            <div className="mt-4 h-full overflow-y-auto pb-8">
                                <FilterContent />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Desktop Sidebar */}
                <aside className="hidden md:block w-64 flex-shrink-0">
                    <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-thin">
                        <FilterContent />
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-grow">
                    <div className="hidden md:flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold font-heading">All Products</h1>
                        <p className="text-muted-foreground">{filteredProducts.length} results</p>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/30 rounded-xl border border-dashed border-border">
                            <div className="bg-background p-4 rounded-full mb-4 shadow-sm">
                                <Filter className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No products found</h3>
                            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                                We couldn't find any products matching your selected filters. Try adjusting your search criteria.
                            </p>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSelectedSubcategories([]);
                                    setSearchParams({});
                                }}
                            >
                                Clear All Filters
                            </Button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Categories;
