import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Wallet, CreditCard, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";

const mockTransactions = [
    { id: "TXN-001", date: "Dec 8, 2024", desc: "Payout for Order #ORD-9283", amount: 4500, type: "credit" },
    { id: "TXN-002", date: "Dec 5, 2024", desc: "Security Deposit Refund", amount: 5000, type: "credit" },
    { id: "TXN-003", date: "Nov 28, 2024", desc: "Rental Payment #ORD-8821", amount: -1500, type: "debit" },
    { id: "TXN-004", date: "Nov 20, 2024", desc: "Withdrawal to Bank Account", amount: -12000, type: "debit" },
];

const UserWallet = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-neutral-900">Wallet</h1>
                    <p className="text-neutral-500">Manage your balance and payment methods.</p>
                </div>
                <Button variant="outline">Statement</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Balance Card */}
                <Card className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-none shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-white/20 rounded-lg">
                                <Wallet className="text-white" size={24} />
                            </div>
                            <Badge className="bg-white/20 text-white hover:bg-white/30 border-0">Verified</Badge>
                        </div>
                        <p className="text-indigo-200 text-sm font-medium">Available Balance</p>
                        <h2 className="text-4xl font-bold mt-1">Rs. 18,500</h2>
                        <div className="mt-6 flex gap-3">
                            <Button size="sm" className="bg-white text-indigo-700 hover:bg-indigo-50 border-none w-full">Withdraw</Button>
                            <Button size="sm" variant="outline" className="bg-transparent text-white border-white/40 hover:bg-white/10 w-full">Top Up</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Cards / Methods */}
                <div className="md:col-span-2 space-y-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-lg">Payment Methods</CardTitle>
                                <Button size="sm" variant="ghost" className="gap-1 text-primary"><Plus size={14} /> Add New</Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded border">
                                        <CreditCard size={20} className="text-slate-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Visa ending in 4242</p>
                                        <p className="text-xs text-slate-500">Expires 12/26</p>
                                    </div>
                                </div>
                                <Badge variant="outline">Default</Badge>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded border">
                                        <CreditCard size={20} className="text-slate-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Mastercard ending in 8821</p>
                                        <p className="text-xs text-slate-500">Expires 09/25</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Transactions */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Reference</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockTransactions.map((tx) => (
                                <TableRow key={tx.id}>
                                    <TableCell>{tx.date}</TableCell>
                                    <TableCell className="font-medium">{tx.desc}</TableCell>
                                    <TableCell className="text-slate-500 text-sm">{tx.id}</TableCell>
                                    <TableCell className={`text-right font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-slate-900'}`}>
                                        {tx.type === 'credit' ? '+' : ''} Rs. {Math.abs(tx.amount).toLocaleString()}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default UserWallet;
