import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export default function FAQ() {
    const { toast } = useToast();

    const handleContact = (method: string) => {
        toast({
            title: `Connecting to ${method}...`,
            description: "Our support team is being notified.",
        });
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl animate-fade-in">
            <h1 className="text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h1>

            <Tabs defaultValue="rentals" className="w-full">
                <TabsList className="mb-8 w-full justify-start overflow-x-auto">
                    <TabsTrigger value="rentals">Rentals</TabsTrigger>
                    <TabsTrigger value="disputes">Dispute Resolution</TabsTrigger>
                    <TabsTrigger value="account">Account</TabsTrigger>
                    <TabsTrigger value="payments">Payments</TabsTrigger>
                </TabsList>

                <TabsContent value="rentals">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How do I return a rented item?</AccordionTrigger>
                            <AccordionContent>
                                Simply go to "My Orders," select the active rental, and click "Initiate Return." You can choose between Self Drop-off or Schedule a Pickup.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>What happens if I damage an item?</AccordionTrigger>
                            <AccordionContent>
                                If you purchased the Damage Waiver (Insurance), minor damages are covered. Otherwise, the repair cost will be deducted from your security deposit.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Can I extend my rental?</AccordionTrigger>
                            <AccordionContent>
                                Yes! You can extend your rental period anytime before the due date from your Order Details page, subject to item availability.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </TabsContent>

                <TabsContent value="disputes">
                    <Card>
                        <CardHeader>
                            <CardTitle>Dispute Resolution Center</CardTitle>
                            <CardDescription>We are here to help resolve issues fairly.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <h3 className="font-semibold">Step 1: Communication First</h3>
                                <p className="text-sm text-muted-foreground">We encourage renters and owners to first try and resolve the issue directly via our secure messaging system. Often, it's just a misunderstanding.</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold">Step 2: Mediation</h3>
                                <p className="text-sm text-muted-foreground">If you can't reach an agreement, escalate the ticket to LeaseWise Support. We act as a neutral mediator and review all evidence (chat logs, photos).</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold">Step 3: Refunds & Claims</h3>
                                <p className="text-sm text-muted-foreground">For damaged items or late returns, you must provide proof (photos, timestamped receipts). Refunds or deductions are processed based on this evidence.</p>
                            </div>
                            <div className="pt-2">
                                <Button variant="destructive" onClick={() => handleContact("Dispute Team")}>Open a Dispute Case</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="account">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="ac-1">
                            <AccordionTrigger>How do I verify my identity?</AccordionTrigger>
                            <AccordionContent>
                                Go to "Trust & Safety" in your dashboard. You'll need to upload a Government ID and a selfie. Verification usually takes less than 5 minutes.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="ac-2">
                            <AccordionTrigger>Is my personal information safe?</AccordionTrigger>
                            <AccordionContent>
                                Absolutely. We use industry-standard encryption and never share your data without consent. See our Privacy Policy for more details.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </TabsContent>

                <TabsContent value="payments">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="pay-1">
                            <AccordionTrigger>When will I get my security deposit back?</AccordionTrigger>
                            <AccordionContent>
                                Security deposits are automatically initiated 48 hours after the owner confirms the item is returned in good condition. Bank processing times may vary.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="pay-2">
                            <AccordionTrigger>What payment methods are accepted?</AccordionTrigger>
                            <AccordionContent>
                                We support major Credit/Debit cards (Visa, Mastercard), Easypaisa, and JazzCash.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </TabsContent>
            </Tabs>
        </div>
    );
}
