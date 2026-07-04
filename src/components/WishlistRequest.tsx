import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Heart } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const WishlistRequest = () => {
    const [open, setOpen] = useState(false);
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setOpen(false);
        toast({
            title: "Wishlist Alert Set!",
            description: "We'll notify you as soon as this item becomes available.",
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Heart className="w-4 h-4" />
                    Request Item
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create Rental Wishlist</DialogTitle>
                    <DialogDescription>
                        Looking for something specific? Tell us, and we'll alert you when it's listed.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="item">Item Name</Label>
                        <Input id="item" placeholder="e.g. Sony A7III Camera" required />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input id="category" placeholder="e.g. Photography" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Description (Optional)</Label>
                        <Textarea id="description" placeholder="Specific model, accessories needed..." />
                    </div>
                    <DialogFooter>
                        <Button type="submit" className="gap-2 bg-primary">
                            <Bell className="w-4 h-4" />
                            Set Alert
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default WishlistRequest;
