import {
    Bell,
    UserPlus,
    ShoppingCart,
    AlertTriangle,
    ShieldAlert,
    CreditCard,
    Truck,
    Server,
    FileText
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const AdminNotificationCenter = () => {
    const navigate = useNavigate();

    // Mock Data based on User Request
    const notifications = [
        {
            id: 1,
            category: "User",
            title: "New User Registered",
            desc: "User #8929 requires identity verification.",
            time: "2m ago",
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
            icon: CreditCard,
            color: "text-pink-500",
            bgColor: "bg-pink-500/10"
        }
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-slate-500 hover:bg-slate-50 rounded-full">
                    <Bell size={24} />
                    <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[380px] p-0 shadow-xl border-slate-200">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center justify-between">
                        <DropdownMenuLabel className="p-0 text-base font-bold text-slate-900">Admin Notifications</DropdownMenuLabel>
                        <span className="text-xs font-medium text-slate-500 bg-white px-2 py-1 rounded-full border border-slate-200">
                            {notifications.length} New
                        </span>
                    </div>
                </div>

                <div className="max-h-[400px] overflow-y-auto py-1">
                    {notifications.map((n) => (
                        <DropdownMenuItem key={n.id} className="flex items-start gap-4 p-4 cursor-pointer hover:bg-slate-50 focus:bg-slate-50 border-b border-slate-50 last:border-0">
                            <div className={`mt-1 h-10 w-10 shrink-0 rounded-full flex items-center justify-center ${n.bgColor} ${n.color}`}>
                                <n.icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <p className="font-semibold text-sm text-slate-900 leading-none flex justify-between items-center">
                                    {n.title}
                                    <span className="text-[10px] font-normal text-slate-400 ml-2">{n.time}</span>
                                </p>
                                <p className="text-xs text-slate-500 leading-snug line-clamp-2">{n.desc}</p>
                                <p className="text-[10px] font-medium text-slate-400 bg-slate-100 inline-block px-1.5 py-0.5 rounded mt-1.5 uppercase tracking-wide">
                                    {n.category}
                                </p>
                            </div>
                        </DropdownMenuItem>
                    ))}
                </div>

                <div className="p-2 bg-slate-50 border-t border-slate-100">
                    <DropdownMenuItem
                        className="justify-center text-primary font-medium cursor-pointer py-3 rounded-md hover:bg-white hover:shadow-sm transition-all"
                        onClick={() => navigate('/admin/notifications')}
                    >
                        View All System Alerts
                    </DropdownMenuItem>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default AdminNotificationCenter;
