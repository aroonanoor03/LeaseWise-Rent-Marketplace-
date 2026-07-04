import {
    Bell,
    Check,
    AlertTriangle,
    ShieldAlert,
    CreditCard,
    Server,
    FileText,
    UserPlus,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AdminNotifications = () => {
    // Extended Mock Data
    const allNotifications = [
        {
            id: 1,
            category: "User",
            title: "New User Registered",
            desc: "User #8929 requires identity verification.",
            time: "2m ago",
            status: "unread",
            icon: UserPlus,
            color: "text-blue-500",
            bgColor: "bg-blue-500/10"
        },
        {
            id: 2,
            category: "Product",
            title: "New Listing Pending",
            desc: "Sony A7III Listing needs approval.",
            time: "15m ago",
            status: "unread",
            icon: FileText,
            color: "text-orange-500",
            bgColor: "bg-orange-500/10"
        },
        {
            id: 3,
            category: "System",
            title: "High Server Load",
            desc: "CPU usage peaked at 85%.",
            time: "1h ago",
            status: "read",
            icon: Server,
            color: "text-red-500",
            bgColor: "bg-red-500/10"
        },
        {
            id: 4,
            category: "Insurance",
            title: "New Damage Claim",
            desc: "Claim #DC-2024-001 filed by Lender.",
            time: "2h ago",
            status: "read",
            icon: ShieldAlert,
            color: "text-purple-500",
            bgColor: "bg-purple-500/10"
        },
        {
            id: 5,
            category: "Payment",
            title: "Payout Failed",
            desc: "Incorrect bank details for User #442.",
            time: "4h ago",
            status: "read",
            icon: CreditCard,
            color: "text-pink-500",
            bgColor: "bg-pink-500/10"
        },
        {
            id: 6,
            category: "System",
            title: "Backup Successful",
            desc: "Daily database backup completed.",
            time: "5h ago",
            status: "read",
            icon: Check,
            color: "text-green-500",
            bgColor: "bg-green-500/10"
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Notifications</h1>
                    <p className="text-slate-500 mt-1">View and manage system alerts and updates.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Filter className="w-4 h-4" />
                        Filter
                    </Button>
                    <Button variant="outline">Mark all as read</Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                        {allNotifications.map((n) => (
                            <div key={n.id} className={`flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors ${n.status === 'unread' ? 'bg-slate-50/50' : ''}`}>
                                <div className={`mt-1 h-10 w-10 shrink-0 rounded-full flex items-center justify-center ${n.bgColor} ${n.color}`}>
                                    <n.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-4 mb-1">
                                        <p className="font-semibold text-slate-900 truncate">{n.title}</p>
                                        <span className="text-xs text-slate-500 whitespace-nowrap">{n.time}</span>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-2">{n.desc}</p>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="secondary" className="font-normal text-xs uppercase tracking-wide">
                                            {n.category}
                                        </Badge>
                                        {n.status === 'unread' && (
                                            <span className="inline-flex h-2 w-2 rounded-full bg-blue-600" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminNotifications;
