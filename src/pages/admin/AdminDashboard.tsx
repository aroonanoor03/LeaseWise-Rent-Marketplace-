import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { adminDashboardStats, recentRentals, pendingApprovals } from "@/data/mockAdminData";
import { ArrowUpRight, MoreHorizontal, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

const AdminDashboard = () => {
    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
                <p className="text-slate-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {adminDashboardStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} className="hover:shadow-md transition-shadow duration-200 border-none shadow-sm ring-1 ring-slate-200/50">
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start">
                                    <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                                        <Icon className={`h-6 w-6 ${stat.color}`} />
                                    </div>
                                    <Badge variant={stat.trend === 'up' ? 'default' : 'destructive'} className="bg-green-100 text-green-700 hover:bg-green-100 border-none shadow-none">
                                        {stat.change}
                                    </Badge>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-sm font-medium text-slate-500">{stat.title}</h3>
                                    <div className="flex items-baseline gap-2 mt-1">
                                        <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                                        <span className="text-xs text-slate-400 font-medium">{stat.period}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Recent Rentals Section */}
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div>
                            <CardTitle className="text-lg font-bold text-slate-900">Recent Rentals</CardTitle>
                            <CardDescription>Latest orders placed on the platform</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-900">
                            View All <ArrowUpRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentRentals.map((rental) => (
                                <div key={rental.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100/80 transition-colors group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-lg bg-white p-1 shadow-sm shrink-0">
                                            <img src={rental.image} alt={rental.item} className="h-full w-full object-cover rounded-md" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900 group-hover:text-green-700 transition-colors">{rental.item}</h4>
                                            <p className="text-sm text-slate-500">Rented by <span className="font-medium text-slate-700">{rental.renter}</span></p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-slate-900">{rental.price}</div>
                                        <Badge variant="outline" className={`mt-1 border-0 ${rental.status === 'Active' ? 'text-green-600 bg-green-50' :
                                                rental.status === 'Pending' ? 'text-blue-600 bg-blue-50' :
                                                    'text-slate-500 bg-slate-100'
                                            }`}>
                                            {rental.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Pending Approvals Section */}
                <Card className="border-none shadow-sm ring-1 ring-slate-200/50 h-fit">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold text-slate-900">Pending Approvals</CardTitle>
                        <CardDescription>Listings waiting for verification</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {pendingApprovals.map((item) => (
                            <div key={item.id} className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                                        <AlertCircle className="h-5 w-5 text-orange-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-slate-900 truncate">{item.title}</h4>
                                        <p className="text-sm text-slate-500">Listed by {item.lister}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Badge variant="secondary" className="bg-orange-50 text-orange-700 hover:bg-orange-100">
                                                Verification Needed
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-4 pt-3 border-t border-slate-50">
                                    <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 h-8 text-xs">
                                        Approve
                                    </Button>
                                    <Button size="sm" variant="outline" className="w-full h-8 text-xs">
                                        Review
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

export default AdminDashboard;
