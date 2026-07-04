import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    LogOut,
    Menu,
    X,
    UserCircle,
    Settings,
    ChevronDown,
    ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Logo from "@/components/Logo";
import AdminNotificationCenter from "@/components/admin/AdminNotificationCenter";
import { authService } from "@/services/authService";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { adminNavigation } from "@/config/adminNavigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";


const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const [openGroups, setOpenGroups] = useState<string[]>(["Overview", "Inventory & Operations"]);
    const [profile, setProfile] = useState<{ username: string; email: string; avatar: string | null } | null>(null);

    const fetchProfile = async () => {
        try {
            const data = await authService.getProfile();
            setProfile(data);
        } catch (err) {
            console.error("Failed to fetch admin profile for layout:", err);
        }
    };

    useEffect(() => {
        fetchProfile();

        // Listen for profile updates from the profile page
        const handleProfileUpdate = () => {
            fetchProfile();
        };
        window.addEventListener('profile-update', handleProfileUpdate);
        return () => {
            window.removeEventListener('profile-update', handleProfileUpdate);
        };
    }, []);

    const handleLogout = () => {
        authService.logout();
        navigate("/login");
    };

    const toggleGroup = (title: string) => {
        setOpenGroups(prev =>
            prev.includes(title)
                ? prev.filter(t => t !== title)
                : [...prev, title]
        );
    };

    return (
        <div className="min-h-screen bg-[#F8F9FC] flex font-sans overflow-hidden">
            {/* Sidebar Container */}
            <aside
                className={`fixed inset-y-0 left-0 z-[60] w-[280px] bg-[#121358] text-white transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 flex flex-col h-screen shadow-2xl lg:shadow-none border-r border-[#232F72]/50`}
            >
                {/* Logo Area */}
                <div className="h-16 shrink-0 flex items-center px-6 bg-[#0b0c38] border-b border-[#232F72]/50">
                    <Link to="/admin" className="flex items-center gap-3">
                        <Logo variant="minimal" className="h-8 w-auto text-white" />
                        <span className="font-bold text-lg tracking-tight text-white">LeaseWise</span>
                    </Link>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden ml-auto text-white/50 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation Links */}
                <ScrollArea className="flex-1 py-6 px-3">
                    <div className="space-y-6">
                        {adminNavigation.map((group) => (
                            <div key={group.title} className="space-y-1">
                                <button
                                    onClick={() => toggleGroup(group.title)}
                                    className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider w-full text-left flex items-center justify-between hover:text-slate-200 transition-colors mb-2"
                                >
                                    {group.title}
                                    {openGroups.includes(group.title) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                </button>

                                {openGroups.includes(group.title) && (
                                    <div className="space-y-1">
                                        {group.items.map((item) => {
                                            const isActive = location.pathname === item.href;
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.title}
                                                    to={item.href}
                                                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group ${isActive
                                                        ? 'bg-[#36ADA3]/15 text-[#36ADA3] border border-[#36ADA3]/30 shadow-sm'
                                                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                                                        }`}
                                                >
                                                    <Icon size={18} className={`shrink-0 ${isActive ? 'text-[#36ADA3]' : 'text-slate-500 group-hover:text-slate-300'}`} />
                                                    <span>{item.title}</span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                {/* Sign Out Link */}
                <div className="p-4 border-t border-[#232F72]/50 shrink-0 bg-[#0b0c38]">
                    <div className="flex items-center gap-3 px-3 py-2 mb-2 rounded-lg bg-[#232F72]/20 border border-[#232F72]/45">
                        <Avatar className="h-8 w-8 rounded-md border border-[#232F72]/50">
                            <AvatarImage src={profile?.avatar ? (profile.avatar.startsWith('http') ? profile.avatar : `http://localhost:8000${profile.avatar}`) : "https://github.com/shadcn.png"} className="object-cover" />
                            <AvatarFallback className="rounded-md bg-slate-800 text-slate-400">
                                {profile?.username ? profile.username.substring(0, 2).toUpperCase() : "AD"}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <div className="text-sm font-medium text-white truncate">{profile?.username || "Admin User"}</div>
                            <div className="text-xs text-slate-400 truncate">{profile?.email || "super@leasewise.com"}</div>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10 gap-2 h-9"
                        onClick={handleLogout}
                    >
                        <LogOut size={16} />
                        <span className="font-medium text-sm">Sign Out</span>
                    </Button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F0F2F5] relative">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 h-16 shrink-0 flex justify-between items-center px-6 sticky top-0 z-40 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md">
                            <Menu size={20} />
                        </button>
                        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                            {adminNavigation.flatMap(g => g.items).find(i => i.href === location.pathname)?.title || "Dashboard"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <AdminNotificationCenter />
                        <div className="h-6 w-[1px] bg-slate-200 hidden sm:block"></div>
                        <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-slate-600 hover:text-slate-900 hidden sm:flex">
                            View Site
                        </Button>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-[1600px] mx-auto animate-in fade-in duration-500">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
