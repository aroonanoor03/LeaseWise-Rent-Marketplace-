import { useState, useMemo } from "react";
import { format, differenceInCalendarDays } from "date-fns";
import { Calendar as CalendarIcon, Info, ShieldCheck, Truck, Zap } from "lucide-react";
import { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import BookingSummaryModal from "./BookingSummaryModal";
import { useToast } from "@/components/ui/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface BookingWidgetProps {
    productTitle: string;
    dailyRate: number;
    securityDeposit: number;
    blockedDates?: Date[];
    isHighValue?: boolean;
    instantBook?: boolean;
}

const BookingWidget = ({
    productTitle,
    dailyRate,
    securityDeposit,
    blockedDates = [],
    isHighValue = false,
    instantBook = false
}: BookingWidgetProps) => {
    const [date, setDate] = useState<DateRange | undefined>();
    const [isDelivery, setIsDelivery] = useState(false);
    const [isInsurance, setIsInsurance] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();

    // Rates
    const TAX_RATE = 0.10;
    const PLATFORM_FEE_RATE = 0.05;
    const DELIVERY_FEE = 1500; // Mocked flat fee
    const INSURANCE_FEE = 500; // Mocked flat fee

    // Calculations
    const totalDays = useMemo(() => {
        if (date?.from && date?.to) {
            return differenceInCalendarDays(date.to, date.from) + 1;
        }
        return 0;
    }, [date]);

    const rentalCost = totalDays * dailyRate;
    const platformFee = rentalCost * PLATFORM_FEE_RATE;
    const tax = rentalCost * TAX_RATE;
    const totalCost = rentalCost + platformFee + tax + (isDelivery ? DELIVERY_FEE : 0) + (isInsurance ? INSURANCE_FEE : 0);

    const handleBookingRequest = () => {
        if (!date?.from || !date?.to) return;
        setIsModalOpen(true);
    };

    const confirmBooking = () => {
        setIsModalOpen(false);
        toast({
            title: instantBook ? "Booking Confirmed!" : "Request Sent",
            description: instantBook
                ? "Your booking is confirmed. Check your email for details."
                : "The lender has been notified and will approve within 24h.",
            variant: "default",
        });
    };

    const disabledDays = [
        { before: new Date() },
        ...blockedDates
    ];

    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm sticky top-24">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold font-heading text-primary">₨ {dailyRate.toLocaleString()}</span>
                        <span className="text-muted-foreground text-sm">/ day</span>
                    </div>
                    {isHighValue && (
                        <div className="flex items-center gap-1.5 mt-2 bg-amber-500/10 text-amber-600 px-2 py-1 rounded text-xs font-medium w-fit">
                            <ShieldCheck className="w-3 h-3" />
                            High Value Item
                        </div>
                    )}
                </div>
                {instantBook && (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <div className="bg-primary/10 text-primary p-2 rounded-full">
                                    <Zap className="w-5 h-5 fill-current" />
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                Instant Booking Available
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                )}
            </div>

            <div className="space-y-6">
                {/* Date Picker */}
                <div className="grid gap-2">
                    <label className="text-sm font-medium">Select Rental Dates</label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal h-12",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                    date.to ? (
                                        <>
                                            {format(date.from, "LLL dd, y")} -{" "}
                                            {format(date.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(date.from, "LLL dd, y")
                                    )
                                ) : (
                                    <span>Pick a date range</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                                disabled={disabledDays}
                            />
                        </PopoverContent>
                    </Popover>
                    {isHighValue && (
                        <p className="text-xs text-muted-foreground">
                            * Calendar shows verified availability slots for this item.
                        </p>
                    )}
                </div>

                {/* Extras Toggles */}
                {totalDays > 0 && (
                    <div className="space-y-4 pt-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <Truck className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Delivery & Pickup</p>
                                    <p className="text-xs text-muted-foreground">Within 10km radius</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">₨ {DELIVERY_FEE}</span>
                                <Switch checked={isDelivery} onCheckedChange={setIsDelivery} />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                    <ShieldCheck className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Damage Protection</p>
                                    <p className="text-xs text-muted-foreground">Coverage up to ₨ 50k</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">₨ {INSURANCE_FEE}</span>
                                <Switch checked={isInsurance} onCheckedChange={setIsInsurance} />
                            </div>
                        </div>
                    </div>
                )}

                {/* Cost Breakdown */}
                {totalDays > 0 && (
                    <div className="bg-secondary/30 p-4 rounded-xl space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">₨ {dailyRate} x {totalDays} days</span>
                            <span>₨ {rentalCost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Platform Fee (5%)</span>
                            <span>₨ {platformFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tax (10%)</span>
                            <span>₨ {tax.toLocaleString()}</span>
                        </div>
                        {isDelivery && (
                            <div className="flex justify-between text-sm text-blue-600">
                                <span>Delivery Fee</span>
                                <span>₨ {DELIVERY_FEE.toLocaleString()}</span>
                            </div>
                        )}
                        {isInsurance && (
                            <div className="flex justify-between text-sm text-green-600">
                                <span>Insurance</span>
                                <span>₨ {INSURANCE_FEE.toLocaleString()}</span>
                            </div>
                        )}
                        <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span className="text-primary">₨ {totalCost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground pt-1">
                            <span>Security Deposit (Refundable)</span>
                            <span>₨ {securityDeposit.toLocaleString()}</span>
                        </div>
                    </div>
                )}

                {/* CTA */}
                <Button
                    className="w-full h-12 text-lg shadow-lg hover:shadow-xl transition-all"
                    size="lg"
                    disabled={!date?.from || !date?.to}
                    onClick={handleBookingRequest}
                >
                    {totalDays > 0
                        ? (instantBook ? "Instant Book" : "Request to Book")
                        : "Check Availability"}
                </Button>

                <div className="text-center text-xs text-muted-foreground">
                    {instantBook
                        ? "Your card will be charged immediately."
                        : "You won't be charged until the lender accepts."}
                </div>
            </div>

            <BookingSummaryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmBooking}
                productTitle={productTitle}
                startDate={date?.from}
                endDate={date?.to}
                dailyRate={dailyRate}
                securityDeposit={securityDeposit}
                totalDays={totalDays}
                platformFee={platformFee}
                tax={tax}
                deliveryFee={isDelivery ? DELIVERY_FEE : 0}
                insuranceFee={isInsurance ? INSURANCE_FEE : 0}
            />

        </div>
    );
};

export default BookingWidget;
