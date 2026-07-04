import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CATEGORY_HIERARCHY } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Upload, MapPin } from "lucide-react";
import { Product } from "@/data/mockData";
import { productService, categoryService, CategoryResponse } from "@/services/api";
import { useAuth } from "@/context/AuthContext";

/**
 * ListItem Page
 * Allows users to create a new listing with category-specific fields.
 */
const ListItem = () => {
    const { toast } = useToast();
    const { isAuthenticated } = useAuth();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        dailyRate: "",
        category: "",
        subcategory: "",
        images: "",
        location: "",
        isAvailable: true,
        availableForPurchase: false, // New field for purchase option
    });

    const [specs, setSpecs] = useState<Record<string, string>>({});
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [categoryMap, setCategoryMap] = useState<Record<string, number>>({});
    const [subcategoryMap, setSubcategoryMap] = useState<Record<string, number>>({});

    // Load categories from backend
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const cats = await categoryService.getAll();
                setCategories(cats);
                
                // Create maps for category name -> ID
                const catMap: Record<string, number> = {};
                const subcatMap: Record<string, number> = {};
                
                cats.forEach(cat => {
                    catMap[cat.name] = cat.id;
                    cat.children.forEach(subcat => {
                        subcatMap[`${cat.name}:${subcat.name}`] = subcat.id;
                    });
                });
                
                setCategoryMap(catMap);
                setSubcategoryMap(subcatMap);
            } catch (error) {
                console.error("Failed to load categories:", error);
            }
        };
        loadCategories();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCategoryChange = (value: string) => {
        setFormData((prev) => ({ ...prev, category: value, subcategory: "" }));
        setSpecs({}); // Reset specs on category change
    };

    const handleSubcategoryChange = (value: string) => {
        setFormData((prev) => ({ ...prev, subcategory: value }));
    };

    const handleSpecChange = (key: string, value: string) => {
        setSpecs((prev) => ({ ...prev, [key]: value }));
    };

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isAuthenticated) {
            toast({
                title: "Authentication Required",
                description: "You must be logged in to create a listing.",
                variant: "destructive"
            });
            navigate("/login");
            return;
        }

        // Basic Validation
        if (!formData.title || !formData.description || !formData.dailyRate || !formData.category || !formData.location) {
            toast({
                title: "Missing Fields",
                description: "Please fill in all required fields (Title, Description, Price, Category, Location).",
                variant: "destructive"
            });
            return;
        }

        if (!formData.images) {
            toast({
                title: "Image Required",
                description: "Please paste an image URL or upload one.",
                variant: "destructive"
            });
            return;
        }

        try {
            // Convert category/subcategory names to IDs
            const categoryId = categoryMap[formData.category] || null;
            const subcategoryKey = formData.category && formData.subcategory 
                ? `${formData.category}:${formData.subcategory}` 
                : '';
            const subcategoryId = subcategoryKey ? (subcategoryMap[subcategoryKey] || null) : null;

            if (!categoryId) {
                toast({
                    title: "Validation Error",
                    description: "Please select a valid category.",
                    variant: "destructive"
                });
                return;
            }

            // Create Product Object for API
            // For now, we rely on pasted URLs or existing file upload mock behavior
            const productPayload: any = {
                title: formData.title,
                description: formData.description,
                dailyRate: Number(formData.dailyRate),
                category: categoryId, // Send category ID
                ...(subcategoryId && { subcategory: subcategoryId }), // Send subcategory ID if exists
                images: formData.images ? [formData.images] : [], // Send as array for additional_images
                location: formData.location,
                specs: specs,
                accessories: [],
                securityDeposit: Number(formData.dailyRate) * 5,
                isRentToOwn: formData.availableForPurchase, // Set based on "Available for Purchase" toggle
                tryBeforeBuy: false,
                deliveryAvailable: false,
                insuranceAvailable: false,
                status: formData.isAvailable ? 'ACTIVE' : 'PENDING' // Set status based on "Available Now" toggle
            };

            console.log("Submitting Listing to API:", productPayload);

            await productService.create(productPayload);

            toast({
                title: "Listing Created!",
                description: "Your item has been successfully listed in the database. Redirecting...",
            });

            // Redirect
            setTimeout(() => {
                navigate("/categories");
            }, 1000);
        } catch (error: any) {
            console.error("Failed to create listing:", error);
            
            // Extract error message from response
            let errorMessage = "Failed to create listing. Please try again.";
            if (error.response) {
                const data = error.response.data;
                if (typeof data === 'string') {
                    errorMessage = data;
                } else if (data.detail) {
                    errorMessage = data.detail;
                } else if (data.error) {
                    errorMessage = data.error;
                } else if (data.message) {
                    errorMessage = data.message;
                } else if (typeof data === 'object') {
                    // Handle field-specific errors
                    const fieldErrors = Object.entries(data)
                        .map(([field, errors]: [string, any]) => {
                            if (Array.isArray(errors)) {
                                return `${field}: ${errors.join(', ')}`;
                            }
                            return `${field}: ${errors}`;
                        })
                        .join('; ');
                    if (fieldErrors) {
                        errorMessage = fieldErrors;
                    }
                }
            } else if (error.request) {
                errorMessage = "Unable to connect to server. Please check your connection.";
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            toast({
                title: "Error Creating Listing",
                description: errorMessage,
                variant: "destructive"
            });
        }
    };

    const getCategoryFields = (category: string) => {
        switch (category) {
            case "Fashion":
                return (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Size</Label>
                                <Select onValueChange={(val) => handleSpecChange("Size", val)}>
                                    <SelectTrigger><SelectValue placeholder="Select Size" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="XS">XS</SelectItem>
                                        <SelectItem value="S">Small</SelectItem>
                                        <SelectItem value="M">Medium</SelectItem>
                                        <SelectItem value="L">Large</SelectItem>
                                        <SelectItem value="XL">XL</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Color</Label>
                                <Input placeholder="e.g. Red, Blue" onChange={(e) => handleSpecChange("Color", e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2 mt-4">
                            <Label>Fabric/Material</Label>
                            <Input placeholder="e.g. Cotton, Silk" onChange={(e) => handleSpecChange("Fabric", e.target.value)} />
                        </div>
                    </>
                );
            case "Electronics":
            case "Gaming PCs":
            case "Cameras":
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Brand</Label>
                            <Input placeholder="e.g. Sony, Apple" onChange={(e) => handleSpecChange("Brand", e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Model Year</Label>
                            <Input placeholder="e.g. 2023" type="number" onChange={(e) => handleSpecChange("Model Year", e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Key Condition / Specs</Label>
                            <Textarea placeholder="e.g. Battery health 90%, No scratches..." onChange={(e) => handleSpecChange("Specs", e.target.value)} />
                        </div>
                    </div>
                );
            case "Furniture":
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Material</Label>
                            <Input placeholder="e.g. Wood, Leather" onChange={(e) => handleSpecChange("Material", e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Dimensions</Label>
                            <Input placeholder="e.g. 6x4 ft" onChange={(e) => handleSpecChange("Dimensions", e.target.value)} />
                        </div>
                    </div>
                );
            case "Vehicles":
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Make/Model</Label>
                            <Input placeholder="e.g. Toyota Corolla" onChange={(e) => handleSpecChange("Model", e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Transmission</Label>
                            <Select onValueChange={(val) => handleSpecChange("Transmission", val)}>
                                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Auto">Automatic</SelectItem>
                                    <SelectItem value="Manual">Manual</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Fuel Type</Label>
                            <Select onValueChange={(val) => handleSpecChange("Fuel", val)}>
                                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Petrol">Petrol</SelectItem>
                                    <SelectItem value="Diesel">Diesel</SelectItem>
                                    <SelectItem value="Electric">Electric</SelectItem>
                                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Year</Label>
                            <Input type="number" placeholder="2022" onChange={(e) => handleSpecChange("Year", e.target.value)} />
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="space-y-2">
                        <Label>Additional Details</Label>
                        <Textarea placeholder="Any other specific details..." onChange={(e) => handleSpecChange("Details", e.target.value)} />
                    </div>
                );
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Home
            </Link>

            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold mb-2">List an Item</h1>
                <p className="text-muted-foreground">Share your gear and start earning today.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

                {/* SECTION 1: BASIC INFO */}
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-lg mb-4">Basic Information</h3>

                        <div className="space-y-2">
                            <Label htmlFor="title">Listing Title</Label>
                            <Input id="title" name="title" placeholder="e.g. Professional DSLR Camera Kit" required onChange={handleInputChange} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" name="description" placeholder="Describe your item in detail..." className="min-h-[120px]" required onChange={handleInputChange} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="dailyRate">Daily Rate (PKR)</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">Rs.</span>
                                    <Input id="dailyRate" name="dailyRate" type="number" className="pl-10" placeholder="0.00" required onChange={handleInputChange} />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* SECTION 2: CATEGORY */}
                <Card>
                    <CardContent className="pt-6 space-y-6">
                        <h3 className="font-semibold text-lg">Category & Specs</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select onValueChange={handleCategoryChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.length > 0 ? (
                                            categories.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                                            ))
                                        ) : (
                                            Object.keys(CATEGORY_HIERARCHY).map((cat) => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            {formData.category && (
                                <div className="space-y-2">
                                    <Label>Subcategory</Label>
                                    <Select onValueChange={handleSubcategoryChange}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Subcategory" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {(() => {
                                                const selectedCategory = categories.find(cat => cat.name === formData.category);
                                                if (selectedCategory && selectedCategory.children.length > 0) {
                                                    return selectedCategory.children.map((sub) => (
                                                        <SelectItem key={sub.id} value={sub.name}>{sub.name}</SelectItem>
                                                    ));
                                                }
                                                // Fallback to mock data
                                                return CATEGORY_HIERARCHY[formData.category]?.map((sub) => (
                                                    <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                                                )) || [];
                                            })()}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                        </div>

                        {formData.category && (
                            <>
                                <Separator />
                                <div className="animate-fade-in">
                                    <h4 className="font-medium mb-4 text-primary">Required Details for {formData.category}</h4>
                                    {getCategoryFields(formData.category)}
                                </div>
                            </>
                        )}

                    </CardContent>
                </Card>

                {/* SECTION 3: IMAGES & LOCATION */}
                <Card>
                    <CardContent className="pt-6 space-y-6">
                        <h3 className="font-semibold text-lg">Images & Location</h3>

                        <div className="space-y-2">
                            <Label>Photos</Label>
                            <div
                                className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                                onClick={() => document.getElementById('file-upload')?.click()}
                            >
                                <Upload className="w-10 h-10 mb-2" />
                                <span className="text-sm font-medium">Click to upload images</span>
                                <span className="text-xs text-muted-foreground/70 mt-1">(Mock Upload)</span>
                            </div>
                            <input
                                id="file-upload"
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        const file = e.target.files[0];
                                        toast({
                                            title: "Image Uploaded",
                                            description: `Successfully uploaded ${file.name}`,
                                        });
                                        // Mock setting the image URL
                                        setFormData(prev => ({ ...prev, images: URL.createObjectURL(file) }));
                                    }
                                }}
                            />
                            {formData.images && (
                                <div className="mt-2 relative w-full h-48 bg-muted rounded-md overflow-hidden animate-fade-in">
                                    <img src={formData.images} alt="Preview" className="w-full h-full object-cover" />
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        className="absolute top-2 right-2 h-8 w-8 p-0"
                                        onClick={() => setFormData(prev => ({ ...prev, images: "" }))}
                                    >
                                        &times;
                                    </Button>
                                </div>
                            )}
                            <Input
                                name="images"
                                placeholder="Or paste image URL"
                                value={formData.images}
                                onChange={handleInputChange}
                                className="mt-2"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Location</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                    <Input name="location" className="pl-9" placeholder="e.g. DHA Phase 6, Lahore" required onChange={handleInputChange} />
                                </div>
                            </div>
                            <div className="flex items-center justify-between border p-3 rounded-md">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Available Now</Label>
                                    <p className="text-xs text-muted-foreground">Make this listing active immediately</p>
                                </div>
                                <Switch
                                    checked={formData.isAvailable}
                                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isAvailable: checked }))}
                                />
                            </div>
                            <div className="flex items-center justify-between border p-3 rounded-md">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Available for Purchase</Label>
                                    <p className="text-xs text-muted-foreground">Allow customers to buy this item (in addition to renting)</p>
                                </div>
                                <Switch
                                    checked={formData.availableForPurchase}
                                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, availableForPurchase: checked }))}
                                />
                            </div>
                        </div>

                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button variant="outline" type="button">Cancel</Button>
                    <Button type="submit" size="lg" className="w-full md:w-auto">Create Listing</Button>
                </div>

            </form>
        </div>
    );
};

export default ListItem;
