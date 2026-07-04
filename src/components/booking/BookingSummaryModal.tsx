import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { ShieldCheck, Info } from "lucide-react";

interface BookingSummaryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    productTitle: string;
    startDate: Date | undefined;
    endDate: Date | undefined;
    dailyRate: number;
    securityDeposit: number;
    totalDays: number;
    platformFee: number;
    tax: number;
    deliveryFee?: number;
    insuranceFee?: number;
}


const BookingSummaryModal = ({
    isOpen,
    onClose,
    onConfirm,
    productTitle,
    startDate,
    endDate,
    dailyRate,
    securityDeposit,
    totalDays,
    platformFee,
    tax,
    deliveryFee = 0,
    insuranceFee = 0,
}: BookingSummaryModalProps) => {
    const rentalTotal = dailyRate * totalDays;
    const grandTotal = rentalTotal + securityDeposit + platformFee + tax + deliveryFee + insuranceFee;


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Confirm Booking Request</DialogTitle>
                    <DialogDescription>
                        You are requesting to rent <span className="font-semibold text-foreground">{productTitle}</span>.
                        The lender has 24 hours to accept.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    {/* Dates */}
                    <div className="flex justify-between items-center bg-secondary/30 p-3 rounded-lg">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase">Dates</p>
                            <p className="font-medium text-sm">
                                {startDate ? format(startDate, "MMM dd") : "-"} - {endDate ? format(endDate, "MMM dd, yyyy") : "-"}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-muted-foreground uppercase">Duration</p>
                            <p className="font-medium text-sm">{totalDays} Days</p>
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span>₨ {dailyRate.toLocaleString()} x {totalDays} days</span>
                            <span>₨ {rentalTotal.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between text-sm items-center">
                            <span className="flex items-center gap-1">
                                Security Deposit <Info className="w-3 h-3 text-muted-foreground" />
                            </span>
                            <span>₨ {securityDeposit.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-muted-foreground ml-4 -mt-2">Refundable upon safe return</p>

                        <div className="flex justify-between text-sm">
                            <span>Service Fee (5%)</span>
                            <span>₨ {platformFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span>Tax (10%)</span>
                            <span>₨ {tax.toLocaleString()}</span>
                        </div>
                        {deliveryFee > 0 && (
                            <div className="flex justify-between text-sm text-blue-600">
                                <span>Delivery Fee</span>
                                <span>₨ {deliveryFee.toLocaleString()}</span>
                            </div>
                        )}
                        {insuranceFee > 0 && (
                            <div className="flex justify-between text-sm text-green-600">
                                <span>Insurance</span>
                                <span>₨ {insuranceFee.toLocaleString()}</span>
                            </div>
                        )}


                        <Separator />

                        <div className="flex justify-between font-bold text-lg">
                            <span>Total Pay Now</span>
                            <span className="text-primary">₨ {grandTotal.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="bg-accent/10 p-3 rounded-lg flex gap-3 items-start border border-accent/20">
                        <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <div className="text-xs text-muted-foreground">
                            <span className="font-semibold text-foreground block mb-1">LeaseWise Escrow Protection</span>
                            Your payment is held securely in escrow and only released to the lender 24 hours after you receive the item.
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={onConfirm} className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90">
                        Confirm & Pay
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default BookingSummaryModal;
