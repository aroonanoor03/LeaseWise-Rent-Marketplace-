import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { transactions, payouts } from "@/data/mockFinanceData";
import { Download, Filter, DollarSign, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const AdminFinance = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Finance Overview</h1>
                    <p className="text-slate-500 mt-1">Manage platform revenue, payouts, and security deposits.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Filter size={16} /> Filter
                    </Button>
                    <Button className="gap-2 bg-slate-900 hover:bg-slate-800">
                        <Download size={16} /> Export Report
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-[#121358] to-[#232F72] text-white border-none shadow-md">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[#36ADA3] text-sm font-medium">Total Revenue</p>
                                <h3 className="text-3xl font-bold mt-1">Rs. 1.2M</h3>
                            </div>
                            <div className="bg-white/20 p-2 rounded-lg text-white">
                                <DollarSign size={20} />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-[#36ADA3] text-sm font-semibold">
                            <span className="bg-white/20 px-1.5 py-0.5 rounded text-white font-medium">+12%</span>
                            from last month
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-sm font-medium">Pending Payouts</p>
                                <h3 className="text-3xl font-bold mt-1 text-slate-900">Rs. 34.5k</h3>
                            </div>
                            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                        <div className="mt-4 text-slate-400 text-sm">
                            8 listers waiting
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-sm font-medium">Held Deposits</p>
                                <h3 className="text-3xl font-bold mt-1 text-slate-900">Rs. 150k</h3>
                            </div>
                            <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                                <ArrowDownLeft size={20} />
                            </div>
                        </div>
                        <div className="mt-4 text-slate-400 text-sm">
                            Active rentals currently secured
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Transactions Table */}
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                        <CardDescription>All inflow and outflow of funds.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Transaction ID</TableHead>
                                    <TableHead>User</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map((trx) => (
                                    <TableRow key={trx.id}>
                                        <TableCell className="font-medium text-slate-900">{trx.id}</TableCell>
                                        <TableCell>{trx.user}</TableCell>
                                        <TableCell>{trx.type}</TableCell>
                                        <TableCell className="font-semibold">{trx.amount}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant="outline" className={`
                                                ${trx.status === 'Completed' ? 'text-green-700 bg-green-50 border-green-200' :
                                                    trx.status === 'Pending' ? 'text-orange-700 bg-orange-50 border-orange-200' :
                                                        trx.status === 'Held' ? 'text-blue-700 bg-blue-50 border-blue-200' :
                                                            'text-slate-700 bg-slate-50'}
                                            `}>
                                                {trx.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Payouts List */}
                <Card className="border-none shadow-sm ring-1 ring-slate-200/50 h-fit">
                    <CardHeader>
                        <CardTitle>Upcoming Payouts</CardTitle>
                        <CardDescription>Scheduled transfers to listers</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {payouts.map((po) => (
                            <div key={po.id} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-semibold text-slate-900">{po.lister}</span>
                                    <span className="font-bold text-slate-900">{po.amount}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">Due: {po.due}</span>
                                    <Button size="sm" variant={po.status === 'Paid' ? "ghost" : "default"} className={po.status === 'Paid' ? "text-green-600 hover:text-green-700" : "bg-slate-900 h-7 text-xs"}>
                                        {po.status === 'Paid' ? 'Paid' : 'Process Payout'}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AdminFinance;
