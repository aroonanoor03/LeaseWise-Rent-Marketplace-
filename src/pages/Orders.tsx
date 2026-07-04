import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";

import { useEffect, useState } from "react";
import { orderService, Order } from "@/services/orderService";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [extendingOrder, setExtendingOrder] = useState<Order | null>(null);
    const [extensionDays, setExtensionDays] = useState("3");
    const { toast } = useToast();

    const handleExtendSubmit = () => {
        if (!extendingOrder) return;

        // Logic to actually extend would go here (API call)
        toast({
            title: "Extension Requested!",
            description: `Request to extend Order #${extendingOrder.id} for ${extensionDays} days sent for approval.`,
        });
        setExtendingOrder(null);
    };

    useEffect(() => {
        const storedOrders = orderService.getOrders();
        // If no orders, maybe show some mock ones for demo purposes? 
        // For now, let's just show what's stored.
        if (storedOrders.length === 0) {
            setOrders([
                {
                    id: "ORD-9283",
                    date: "Dec 8, 2024",
                    total: 12500,
                    status: "Active Rental",
                    items: ["Canon EOS R5", "Tripod"],
                    returnDate: "Dec 15, 2024"
                },
                {
                    id: "ORD-8821",
                    date: "Nov 20, 2024",
                    total: 4500,
                    status: "Completed",
                    items: ["Camping Tent (4 Person)"],
                    returnDate: "Nov 23, 2024"
                }
            ]);
        } else {
            setOrders(storedOrders);
        }
    }, []);

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl animate-fade-in">
            <h1 className="text-3xl font-bold mb-8">Order Management</h1>

            {orders.map(order => (
                <Card key={order.id} className="mb-6">
                    <CardHeader className="bg-slate-50 border-b flex flex-row items-center justify-between py-4">
                        <div>
                            <CardTitle className="text-base font-bold">Order #{order.id}</CardTitle>
                            <div className="text-sm text-muted-foreground">Placed on {order.date}</div>
                        </div>
                        <div className="flex gap-4 items-center">
                            <div className="text-right">
                                <div className="text-sm text-muted-foreground">Total</div>
                                <div className="font-bold">Rs. {order.total.toLocaleString()}</div>
                            </div>
                            <Button variant="outline" size="sm">Invoice</Button>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    {order.status === 'Active Rental' ? <Clock className="w-4 h-4 text-orange-500" /> : <CheckCircle className="w-4 h-4 text-green-500" />}
                                    <span className="font-semibold text-foreground">{order.status}</span>
                                </div>
                                <div className="text-sm text-muted-foreground mb-4">
                                    {order.status === 'Active Rental' ? `Return due by ${order.returnDate}` : `Returned on ${order.returnDate}`}
                                </div>
                                <div className="flex gap-2">
                                    {order.items.map((item, i) => (
                                        <Badge key={i} variant="secondary">{item}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {order.status === 'Active Rental' && (
                                    <Button
                                        variant="outline"
                                        className="border-primary text-primary hover:bg-primary/5"
                                        onClick={() => setExtendingOrder(order)}
                                    >
                                        Extend Rental
                                    </Button>
                                )}
                                <Button>Track Order</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
            {/* EXTEND RENTAL DIALOG */}
            <Dialog open={!!extendingOrder} onOpenChange={(open) => !open && setExtendingOrder(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Extend Rental</DialogTitle>
                        <DialogDescription>
                            Choose how many days you want to extend your rental for.
                            Extra charges will apply based on the daily rate.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="days" className="text-right">
                                Days
                            </Label>
                            <Input
                                id="days"
                                type="number"
                                min="1"
                                value={extensionDays}
                                onChange={(e) => setExtensionDays(e.target.value)}
                                className="col-span-3"
                            />
                        </div>
                        <div className="bg-blue-50 text-blue-800 p-3 rounded-md text-sm">
                            Estimated extra cost: <span className="font-bold">Rs. {parseInt(extensionDays || "0") * 2500}</span>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setExtendingOrder(null)}>Cancel</Button>
                        <Button onClick={handleExtendSubmit}>Confirm Extension</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
