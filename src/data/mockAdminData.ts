import {
    Users,
    ShoppingBag,
    AlertTriangle,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Clock,
    CheckCircle2,
    XCircle
} from "lucide-react";

export const adminDashboardStats = [
    {
        title: "Total Revenue",
        value: "Rs. 1.2M",
        change: "+12.5%",
        trend: "up",
        period: "from last month",
        icon: DollarSign,
        color: "text-green-600",
        bg: "bg-green-100"
    },
    {
        title: "Active Users",
        value: "2,543",
        change: "+180",
        trend: "up",
        period: "new this week",
        icon: Users,
        color: "text-blue-600",
        bg: "bg-blue-100"
    },
    {
        title: "Active Listings",
        value: "856",
        change: "+45",
        trend: "up",
        period: "pending approval",
        icon: ShoppingBag,
        color: "text-purple-600",
        bg: "bg-purple-100"
    },
    {
        title: "Open Disputes",
        value: "12",
        change: "3",
        trend: "down", // bad trend but number is low? or "Urgent actions"
        period: "urgent actions required",
        icon: AlertTriangle,
        color: "text-red-600",
        bg: "bg-red-100"
    }
];

export const recentRentals = [
    {
        id: "ORD-7829",
        item: "Canon EOS R5",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=100&h=100",
        renter: "Ali K.",
        price: "Rs. 4,500",
        status: "Active",
        timeLeft: "2 days left"
    },
    {
        id: "ORD-7830",
        item: "Sony PlayStation 5",
        image: "https://images.unsplash.com/photo-1606144042614-b0417c0ed615?auto=format&fit=crop&q=80&w=100&h=100",
        renter: "Sarah J.",
        price: "Rs. 2,000",
        status: "Pending",
        timeLeft: "Starts tomorrow"
    },
    {
        id: "ORD-7831",
        item: "Hiking Gear Set",
        image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=100&h=100",
        renter: "Mike T.",
        price: "Rs. 3,500",
        status: "Completed",
        timeLeft: "Returned today"
    },
    {
        id: "ORD-7832",
        item: "DJI Mavic Air 2",
        image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=100&h=100",
        renter: "Zara B.",
        price: "Rs. 5,000",
        status: "Active",
        timeLeft: "1 day left"
    },
    {
        id: "ORD-7833",
        item: "GoPro Hero 9",
        image: "https://images.unsplash.com/photo-1564466012497-7e868c2eeec2?auto=format&fit=crop&q=80&w=100&h=100",
        renter: "Hamza A.",
        price: "Rs. 1,500",
        status: "Active",
        timeLeft: "3 days left"
    }
];

export const pendingApprovals = [
    {
        id: "LST-9001",
        title: "Sony PlayStation 5",
        lister: "Sarah J.",
        posted: "2 hours ago",
        status: "Pending Inspection",
        image: "https://images.unsplash.com/photo-1606144042614-b0417c0ed615?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: "LST-9002",
        title: "Professional Drill Set",
        lister: "Ahmed Construction",
        posted: "5 hours ago",
        status: "Missing Documents",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: "LST-9003",
        title: "Wedding Arch",
        lister: "Events Co.",
        posted: "1 day ago",
        status: "Pending Approval",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=100&h=100"
    }
];
