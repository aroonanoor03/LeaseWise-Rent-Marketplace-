import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
    Card, CardContent, CardHeader, CardTitle, CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line
} from "recharts";
import {
    Download,
    TrendingUp,
    TrendingDown,
    Calendar,
    BrainCircuit,
    DollarSign,
    Package,
    Users,
    MapPin,
    AlertCircle
} from "lucide-react";
import {
    analyticsKPIs,
    monthlyPerformance,
    yearlyBreakdown,
    profitByCategory,
    profitByCity,
    profitBySeller,
    feeBreakdown,
    aiPredictions
} from "@/data/mockAnalyticsData";

const AdminAnalytics = () => {
    const [dateRange, setDateRange] = useState("this-year");
    const { toast } = useToast();

    const handleRangeChange = (value: string) => {
        setDateRange(value);
        if (value === 'custom') {
            toast({ title: "Custom Range", description: "Date picker would open here." });
        } else {
            // Simulate data refresh
            toast({
                title: "Filters Updated",
                description: `Showing data for: ${value.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}`
            });
        }
    };

    return (
        <div className="space-y-8">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analytics & Reports</h1>
                    <p className="text-slate-500 mt-1">Deep insights into revenue, profit, and platform health.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Select value={dateRange} onValueChange={handleRangeChange}>
                        <SelectTrigger className="w-[180px]">
                            <Calendar className="mr-2 h-4 w-4" />
                            <SelectValue placeholder="Select Range" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="today">Today</SelectItem>
                            <SelectItem value="this-week">This Week</SelectItem>
                            <SelectItem value="this-month">This Month</SelectItem>
                            <SelectItem value="last-month">Last Month</SelectItem>
                            <SelectItem value="this-year">This Year</SelectItem>
                            <SelectItem value="last-year">Last Year</SelectItem>
                            <SelectItem value="custom">Custom Range...</SelectItem>
                        </SelectContent>
                    </Select>

                    <Button variant="outline" className="gap-2" onClick={() => alert("Simulating PDF Export...")}>
                        <Download size={16} /> Export PDF
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={() => alert("Simulating Excel Export...")}>
                        <Download size={16} /> Export Excel
                    </Button>
                </div>
            </div>

            {/* Top KPI Cards (Profit Overview) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard title="Total Revenue" value={analyticsKPIs.totalRevenue} icon={DollarSign} color="text-green-600" bg="bg-green-100" />
                <KPICard title="Total Profit" value={analyticsKPIs.totalProfit} sub="Net Earnings" icon={TrendingUp} color="text-blue-600" bg="bg-blue-100" />
                <KPICard title="Lister Payouts" value={analyticsKPIs.totalPayouts} icon={Users} color="text-purple-600" bg="bg-purple-100" />
                <KPICard title="Total Orders" value={analyticsKPIs.totalOrders} icon={Package} color="text-orange-600" bg="bg-orange-100" />
            </div>

            {/* AI Prediction & Fee Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Prediction Card */}
                <Card className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white border-none shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <BrainCircuit size={120} />
                    </div>
                    <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-indigo-500 hover:bg-indigo-600 text-white border-0">AI BETA</Badge>
                        </div>
                        <CardTitle className="text-2xl font-bold flex items-center gap-2">
                            Smart Prediction
                        </CardTitle>
                        <CardDescription className="text-indigo-200">
                            Forecast for next month based on historical data.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10">
                        <div>
                            <p className="text-indigo-300 text-sm">Expected Revenue Growth</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-white">{aiPredictions.nextMonthRevenue}</span>
                            </div>
                        </div>
                        <div className="space-y-2 pt-2 border-t border-indigo-700/50">
                            <div className="flex justify-between text-sm">
                                <span className="text-indigo-300">Reason:</span>
                                <span className="font-medium">{aiPredictions.reason}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-indigo-300">Peak Dates:</span>
                                <span className="font-medium">{aiPredictions.highDemandDates}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-indigo-300">Hot Category:</span>
                                <span className="font-medium text-indigo-100">{aiPredictions.topCategory}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly Profit Chart */}
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardHeader>
                        <CardTitle>Monthly Profit & Revenue</CardTitle>
                        <CardDescription>Performance trends over the selected period.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyPerformance} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(value) => `Rs.${value / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        cursor={{ fill: 'transparent' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="revenue" name="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                    <Bar dataKey="payouts" name="Lister Payouts" fill="#cbd5e1" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                    <Bar dataKey="profit" name="Net Profit" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Fee Breakdown Cards */}
            <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Fee Analysis & Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <FeeCard title="Commission" value={feeBreakdown.platformCommission} />
                    <FeeCard title="Insurance Profit" value={feeBreakdown.insuranceProfit} />
                    <FeeCard title="Logistics" value={feeBreakdown.logisticsProfit} />
                    <FeeCard title="Late Fees" value={feeBreakdown.lateFees} />
                    <FeeCard title="Cancellations" value={feeBreakdown.cancellationFees} />
                </div>
            </div>

            {/* Detailed Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Yearly Report Table */}
                <Card className="border-none shadow-sm ring-1 ring-slate-200/50 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Detailed Yearly Report</CardTitle>
                        <CardDescription>Monthly breakdown of all financial metrics.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Month</TableHead>
                                    <TableHead>Orders</TableHead>
                                    <TableHead>Revenue</TableHead>
                                    <TableHead>Payouts</TableHead>
                                    <TableHead>Commission</TableHead>
                                    <TableHead>Logistics</TableHead>
                                    <TableHead>Insurance</TableHead>
                                    <TableHead className="text-right">Net Profit</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {yearlyBreakdown.map((row) => (
                                    <TableRow key={row.month}>
                                        <TableCell className="font-medium">{row.month}</TableCell>
                                        <TableCell>{row.orders}</TableCell>
                                        <TableCell>Rs. {row.revenue}</TableCell>
                                        <TableCell className="text-slate-500">Rs. {row.payouts}</TableCell>
                                        <TableCell>Rs. {row.commission}</TableCell>
                                        <TableCell>Rs. {row.delivery}</TableCell>
                                        <TableCell>Rs. {row.insurance}</TableCell>
                                        <TableCell className="text-right font-bold text-green-600">Rs. {row.profit}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Profit By Category */}
                <Card className="border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardHeader>
                        <CardTitle>Profit by Category</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Revenue</TableHead>
                                    <TableHead className="text-right">Profit</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitByCategory.map((item) => (
                                    <TableRow key={item.category}>
                                        <TableCell className="font-medium">{item.category}</TableCell>
                                        <TableCell>Rs. {item.revenue}</TableCell>
                                        <TableCell className="text-right font-bold text-green-600">Rs. {item.profit}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Profit By Seller */}
                <Card className="border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardHeader>
                        <CardTitle>Top Performing Listers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Seller</TableHead>
                                    <TableHead>Revenue Generated</TableHead>
                                    <TableHead className="text-right">Profit Earned</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitBySeller.map((item) => (
                                    <TableRow key={item.seller}>
                                        <TableCell className="font-medium">{item.seller}</TableCell>
                                        <TableCell>Rs. {item.revenue}</TableCell>
                                        <TableCell className="text-right font-bold text-green-600">Rs. {item.profit}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const KPICard = ({ title, value, sub, icon: Icon, color, bg }: any) => (
    <Card className="hover:shadow-md transition-shadow duration-200 border-none shadow-sm ring-1 ring-slate-200/50">
        <CardContent className="p-6">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">{title}</p>
                    <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
                    {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
                </div>
                <div className={`p-2.5 rounded-lg ${bg} ${color}`}>
                    <Icon size={20} />
                </div>
            </div>
        </CardContent>
    </Card>
);

const FeeCard = ({ title, value }: any) => (
    <Card className="border-none shadow-sm bg-slate-50">
        <CardContent className="p-4">
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{title}</p>
            <p className="text-lg font-bold text-slate-900 mt-1">{value}</p>
        </CardContent>
    </Card>
);

export default AdminAnalytics;
