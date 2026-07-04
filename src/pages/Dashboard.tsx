import { useNavigate } from "react-router-dom";
import {
    Package,
    ShieldCheck,
    CreditCard,
    MapPin,
    Store,
    Briefcase,
    Gift,
    AlertTriangle,
    MessageSquare,
    Heart,
    FileText,
    HeadphonesIcon,
} from "lucide-react";
import { authService } from "@/services/authService";
import { DashboardCard } from "../components/dashboard/DashboardCard";

const dashboardItems = [
    {
        title: "My Orders",
        description: "View active rentals, track return dates, or cancel bookings.",
        icon: Package,
        href: "/orders", // Updated to existing Orders page
    },
    {
        title: "Profile & Security",
        description: "Edit email, password, verification, and address.",
        icon: ShieldCheck,
        href: "/profile", // New Profile Page
    },
    {
        title: "Wallet & Payments",
        description: "Manage balance, cards, and transaction history.",
        icon: CreditCard,
        href: "/wallet", // New Wallet Page
    },
    {
        title: "My Listings",
        description: "Manage your listed items, update availability and pricing.",
        icon: Store,
        href: "/listings", // New Listings Page
    },
    // {
    //     title: "Business Account",
    //     description: "Upgrade to a business profile, add tax ID, and view metrics.",
    //     icon: Briefcase,
    //     href: "/business/upgrade",
    // },
    // {
    //     title: "Gift Cards",
    //     description: "Redeem promo codes and view your available credits.",
    //     icon: Gift,
    //     href: "/credits",
    // },
    // {
    //     title: "Disputes",
    //     description: "Open a dispute or upload evidence for damage reports.",
    //     icon: AlertTriangle,
    //     href: "/disputes",
    // },
    {
        title: "Messages",
        description: "Check your inbox for renter–lister chats.",
        icon: MessageSquare,
        href: "/messages", // New Chat Page
    },
    {
        title: "Wishlist",
        description: "View your saved items and price drop alerts.",
        icon: Heart,
        href: "/wishlist", // New Wishlist Page
    },
    {
        title: "Documents", // Kept as placeholder or existing?
        description: "Access receipts, invoices, and rental agreements.",
        icon: FileText,
        href: "/documents",
    },
    {
        title: "Customer Support",
        description: "Browse FAQs or submit a support ticket.",
        icon: HeadphonesIcon,
        href: "/support",
    },
];

const Dashboard = () => {
    const navigate = useNavigate();

    // Smart Widgets Data (Mock)
    const activeRental = {
        item: "Canon EOS R5 Kit",
        returnDate: "Tomorrow",
        status: "Due Soon",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200"
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pb-20 pt-8 animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                {/* 1. Welcome & Smart Widgets */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold font-heading text-neutral-900 mb-6">
                        Welcome back, {authService.getCurrentUser()?.split('@')[0].replace(/^\w/, c => c.toUpperCase()) || 'Guest'}! 👋
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Active Rental Widget */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/orders')}>
                            <div className="h-16 w-16 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                                <img src={activeRental.image} alt="Rental" className="h-full w-full object-cover" />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">Active Rental</p>
                                <h3 className="font-semibold text-slate-900">{activeRental.item}</h3>
                                <p className="text-sm text-slate-500">Return by: <span className="font-medium text-slate-700">{activeRental.returnDate}</span></p>
                            </div>
                        </div>

                        {/* Wallet Widget */}
                        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-xl shadow-md text-white cursor-pointer hover:opacity-95 transition-opacity" onClick={() => navigate('/wallet')}>
                            <div className="flex justify-between items-start mb-2">
                                <CreditCard className="text-indigo-200" size={20} />
                                <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">WALLET</span>
                            </div>
                            <p className="text-indigo-100 text-sm">Available Balance</p>
                            <h3 className="text-2xl font-bold">Rs. 18,500</h3>
                        </div>

                        {/* Quick Stats Widget */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm grid grid-cols-2 gap-4">
                            <div className="text-center p-2 rounded-lg hover:bg-slate-50 cursor-pointer" onClick={() => navigate('/messages')}>
                                <MessageSquare className="mx-auto text-blue-500 mb-1" size={20} />
                                <span className="text-xs font-semibold text-slate-600">3 New Msgs</span>
                            </div>
                            <div className="text-center p-2 rounded-lg hover:bg-slate-50 cursor-pointer" onClick={() => navigate('/wishlist')}>
                                <Heart className="mx-auto text-pink-500 mb-1" size={20} />
                                <span className="text-xs font-semibold text-slate-600">12 Saved</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Main Grid Navigation (Updated) */}
                <h2 className="text-xl font-bold text-neutral-900 mb-4">Quick Access</h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {dashboardItems.map((item) => (
                        <DashboardCard
                            key={item.title}
                            title={item.title}
                            description={item.description}
                            icon={item.icon}
                            onClick={() => navigate(item.href)}
                        />
                    ))}
                </div>


            </div>
        </div>
    );
};


export default Dashboard;
