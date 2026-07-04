import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle, CheckCircle2, MessageSquare, Clock, User, Calendar, ShieldAlert } from "lucide-react";

const MOCK_DISPUTES = [
    { id: "DSP-001", user: "Ali Khan", item: "Canon EOS R5", reason: "Item damaged upon arrival", status: "Open", date: "2023-12-08", urgency: "High", description: "The renter claims the camera sensor was dirty and the body had scratches not mentioned in the listing." },
    { id: "DSP-002", user: "Sarah J.", item: "PS5 Controller", reason: "Late return fee dispute", status: "In Progress", date: "2023-12-07", urgency: "Medium", description: "Renter returned the item 2 days late but refuses to pay the late fee, citing traffic conditions." },
    { id: "DSP-003", user: "Bilal A.", item: "Camping Tent", reason: "Missing accessories", status: "Resolved", date: "2023-12-01", urgency: "Low", description: "Tent pegs were missing. Owner has been compensated." },
];

export default function DisputesManagement() {
    const [selectedDispute, setSelectedDispute] = useState<typeof MOCK_DISPUTES[0] | null>(null);

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Dispute Resolution <span className="text-red-500 font-mono text-lg ml-2">{MOCK_DISPUTES.filter(d => d.status !== 'Resolved').length} Open</span></h2>
                    <p className="text-muted-foreground">Review and adjudicate claims between renters and listers.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-red-50 border-red-100">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-red-600">Urgent Action</CardTitle>
                        <AlertCircle className="h-4 w-4 text-red-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-700">1</div>
                        <p className="text-xs text-red-600">Requires immediate attention</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Awaiting admin response</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Resolved (This Month)</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">14</div>
                        <p className="text-xs text-muted-foreground">Cases closed successfully</p>
                    </CardContent>
                </Card>
            </div>

            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Case ID</TableHead>
                            <TableHead>Involved Parties</TableHead>
                            <TableHead>Reason</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date Opened</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {MOCK_DISPUTES.map((dispute) => (
                            <TableRow key={dispute.id}>
                                <TableCell className="font-medium">{dispute.id}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>{dispute.user}</span>
                                        <span className="text-xs text-muted-foreground">re: {dispute.item}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{dispute.reason}</TableCell>
                                <TableCell>
                                    <Badge variant={dispute.status === 'Open' ? 'destructive' : dispute.status === 'Resolved' ? 'outline' : 'secondary'}>
                                        {dispute.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{dispute.date}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="gap-2"
                                        onClick={() => setSelectedDispute(dispute)}
                                    >
                                        <MessageSquare className="w-4 h-4" /> View Details
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={!!selectedDispute} onOpenChange={(open) => !open && setSelectedDispute(null)}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <ShieldAlert className="h-5 w-5 text-orange-500" />
                            Dispute Details: {selectedDispute?.id}
                        </DialogTitle>
                        <DialogDescription>
                            Review the details of this dispute below.
                        </DialogDescription>
                    </DialogHeader>
                    {selectedDispute && (
                        <div className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                        <User className="h-3 w-3" /> Reported By
                                    </p>
                                    <p className="text-sm font-medium">{selectedDispute.user}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                        <Calendar className="h-3 w-3" /> Date Opened
                                    </p>
                                    <p className="text-sm">{selectedDispute.date}</p>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Item Involved</p>
                                <p className="text-sm font-semibold">{selectedDispute.item}</p>
                            </div>

                            <div className="space-y-1 p-3 bg-muted/50 rounded-md border">
                                <p className="text-xs font-medium text-muted-foreground mb-1">Reason for Dispute</p>
                                <p className="text-sm text-foreground">{selectedDispute.reason}</p>
                            </div>

                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Description</p>
                                <p className="text-sm text-foreground leading-relaxed">
                                    {selectedDispute.description}
                                </p>
                            </div>

                            <div className="flex justify-end pt-2">
                                <Badge variant={selectedDispute.status === 'Open' ? 'destructive' : selectedDispute.status === 'Resolved' ? 'outline' : 'secondary'}>
                                    Status: {selectedDispute.status}
                                </Badge>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
