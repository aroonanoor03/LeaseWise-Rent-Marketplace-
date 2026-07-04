import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
    Search, Package, ShieldCheck, CreditCard, Lock,
    AlertTriangle, MessageCircle, RefreshCw, FileText,
    ChevronRight, Sparkles, XCircle, CheckCircle, Bell
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function CustomerService() {
    const navigate = useNavigate();
    const [activeTopic, setActiveTopic] = useState("Recommended");
    const [searchQuery, setSearchQuery] = useState("");
    const [aiResponse, setAiResponse] = useState<{ answer: string; relatedLink?: string; relatedLinkText?: string } | null>(null);
    const [isSearching, setIsSearching] = useState(false);

    // 1. Mock NLP Knowledge Base
    const nlpKnowledgeBase = [
        { keywords: ["return", "refund", "money", "back"], answer: "To return an item, go to 'My Orders', select the rental, and click 'Return Item'. Refunds are processed within 5-7 business days after inspection.", link: "/orders", linkText: "Go to My Orders" },
        { keywords: ["track", "delivery", "shipping", "shipped"], answer: "You can track your rental status in real-time from the Order Details page. We use reputable couriers for safe delivery.", link: "/orders", linkText: "Track Package" },
        { keywords: ["damage", "broken", "scratch", "accident"], answer: "Don't panic! If an item is damaged, please report it immediately via the Dispute Center. Our insurance policy may cover minor damages.", link: "/disputes", linkText: "Report Damage" },
        { keywords: ["extend", "late", "longer", "keep"], answer: "Need it for longer? You can extend your rental period from the Order Details page, provided the item hasn't been booked by someone else.", link: "/orders", linkText: "Extend Rental" },
        { keywords: ["payment", "card", "wallet", "balance"], answer: "You can manage your saved cards and view your wallet balance in the Wallet section of your account.", link: "/wallet", linkText: "Go to Wallet" },
        { keywords: ["verify", "id", "cnic", "identity"], answer: "Identity verification is required for all lenders and high-value renters. You can upload your ID in the Profile Verification tab.", link: "/profile", linkText: "Verify Identity" },
        { keywords: ["list", "sell", "rent out", "lender"], answer: "Want to earn money? Click 'List Item' in the menu to start renting out your gear. It takes less than 2 minutes!", link: "/list-item", linkText: "List an Item" },
    ];

    // 2. Search Handler (Simulated NLP)
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setAiResponse(null);

        // Simulate network delay
        setTimeout(() => {
            const query = searchQuery.toLowerCase();
            const match = nlpKnowledgeBase.find(item => item.keywords.some(k => query.includes(k)));

            if (match) {
                setAiResponse({ answer: match.answer, relatedLink: match.link, relatedLinkText: match.linkText });
            } else {
                setAiResponse({ answer: "I couldn't find a specific answer for that. Please try rephrasing or browse the help topics below. Our support team is also available 24/7.", relatedLink: "/support/contact", relatedLinkText: "Contact Support" });
            }
            setIsSearching(false);
        }, 800);
    };

    // 3. Categorized Quick Links (Filtering System)
    const allLinks = {
        "Recommended": [
            { title: "Track your rental", desc: "Track packages in Your Orders", href: "/orders" },
            { title: "Return Items You Rented", desc: "Return your orders using our Online Return Center", href: "/orders" },
            { title: "Manage Your Listings", desc: "Update availability and pricing", href: "/listings" },
            { title: "Extend a Rental", desc: "Keep an item for longer", href: "/orders" },
        ],
        "Where's my stuff": [
            { title: "Track your rental", desc: "See current location of your gear", href: "/orders" },
            { title: "Contact Transporter", desc: "Get courier contact details", href: "/orders" },
        ],
        "Returns and Refunds": [
            { title: "Start a Return", desc: "Print shipping label for return", href: "/orders" },
            { title: "Check Refund Status", desc: "View processing timelines", href: "/wallet" },
            { title: "Dispute a Charge", desc: "Report incorrect fees", href: "/disputes" },
        ],
        "Managing Your Account": [
            { title: "Update Profile", desc: "Change name, email or phone", href: "/profile" },
            { title: "Verify Identity", desc: "Upload ID documents", href: "/profile" },
            { title: "Change Password", desc: "Update login credentials", href: "/profile" },
        ]
        // Add more mapped categories as needed, defaulting to Recommended if empty
    };

    // Fallback for undefined categories
    const shownLinks = allLinks[activeTopic as keyof typeof allLinks] || allLinks["Recommended"];

    const helpCategories = [
        { icon: Package, title: "A rental, order or return", link: "/orders" },
        { icon: Lock, title: "Help with signing in", link: "/login" },
        { icon: ShieldCheck, title: "Identity & Verification", link: "/profile" },
        // { icon: CreditCard, title: "Payments & Wallet", link: "/wallet" }, // Removed per user request
        { icon: Bell, title: "Message and notification settings", link: "/profile" }, // Added per request
        { icon: RefreshCw, title: "Disputes & Damages", link: "/disputes" },
        { icon: AlertTriangle, title: "Report suspicious activity", link: "/support/report" },
        { icon: FileText, title: "Terms & Rental Policies", link: "/terms" },
        { icon: MessageCircle, title: "Contact Support", link: "/messages" },
    ];

    const sidebarTopics = ["Recommended", "Where's my stuff", "Returns and Refunds", "Managing Your Account", "Security & Privacy", "Payment & Pricing", "Devices & Solutions"];

    return (
        <div className="min-h-screen bg-gray-50/50 pb-20 animate-fade-in">
            {/* Header Section */}
            <div className="bg-[#0F172A] text-white py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <h1 className="text-3xl font-bold mb-6 text-center">Welcome to LeaseWise Support</h1>
                    <p className="text-center text-slate-300 mb-8 max-w-2xl mx-auto">We can help you take care of most things here, sign in to get started.</p>

                    {/* Main Categories Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        {helpCategories.map((cat, idx) => (
                            <Link to={cat.link} key={idx}>
                                <div className="bg-white text-slate-900 rounded-lg p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer min-h-[80px]">
                                    <div className="bg-slate-100 p-2 rounded-full flex-shrink-0">
                                        <cat.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <span className="font-medium text-sm leading-tight">{cat.title}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Search & Help Library Section */}
            <div className="container mx-auto max-w-6xl px-4 py-8">

                {/* Search Bar with NLP */}
                <div className="max-w-4xl mx-auto mb-12">
                    <h2 className="text-2xl font-bold mb-4 text-slate-900">Search our help library</h2>
                    <form onSubmit={handleSearch} className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-12 h-14 text-lg shadow-sm border-slate-300 rounded-lg pr-32"
                            placeholder="Type something like, 'how to return an item'"
                        />
                        <Button
                            type="submit"
                            className="absolute right-2 top-2 bottom-2 bg-[#0F172A]"
                            disabled={isSearching}
                        >
                            {isSearching ? "Thinking..." : "Assistant"}
                        </Button>
                    </form>

                    {/* AI Response Card */}
                    {aiResponse && (
                        <div className="mt-6 animate-in fade-in slide-in-from-top-4 duration-500">
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6 relative overflow-hidden">
                                <div className="flex items-start gap-4 z-10 relative">
                                    <div className="bg-white p-2 rounded-full shadow-sm text-blue-600">
                                        <Sparkles size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-900 mb-2">AI Assistant Answer</h3>
                                        <p className="text-slate-700 leading-relaxed mb-4">{aiResponse.answer}</p>
                                        <Button
                                            variant="outline"
                                            className="bg-white border-blue-200 text-blue-700 hover:bg-blue-50"
                                            onClick={() => navigate(aiResponse.relatedLink || '/orders')}
                                        >
                                            {aiResponse.relatedLinkText || "View Details"} <ChevronRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </div>
                                    <button onClick={() => setAiResponse(null)} className="text-slate-400 hover:text-slate-600">
                                        <XCircle size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar topics (Interactive) */}
                    <div className="space-y-1">
                        <h3 className="font-bold text-lg mb-4 px-2">All help topics</h3>
                        {sidebarTopics.map((topic, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTopic(topic)}
                                className={`w - full text - left px - 4 py - 2.5 rounded - md text - sm font - medium transition - colors flex items - center justify - between ${activeTopic === topic ? "bg-[#0F172A] text-white" : "text-slate-600 hover:bg-slate-100"} `}
                            >
                                {topic}
                                {activeTopic === topic && <ChevronRight className="w-4 h-4 opacity-50" />}
                            </button>
                        ))}
                    </div>

                    {/* Quick Actions Content (Dynamic) */}
                    <div className="lg:col-span-3">
                        <h3 className="font-bold text-xl mb-6 text-slate-900">{activeTopic}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {shownLinks.map((link, idx) => (
                                <Link to={link.href} key={idx}>
                                    <Card className="hover:shadow-md transition-all cursor-pointer border-slate-200 h-full group">
                                        <CardContent className="p-6 flex gap-4">
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors">{link.title}</h4>
                                                <p className="text-sm text-slate-500 mb-0">{link.desc}</p>
                                            </div>
                                            <ChevronRight className="text-slate-300 group-hover:text-primary transition-colors" />
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>

                        {shownLinks.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
                                <p className="text-slate-500">No quick actions available for this category yet.</p>
                                <Button variant="link" className="text-primary mt-2">Browse all help articles</Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
