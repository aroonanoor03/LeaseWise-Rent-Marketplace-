import { Bell, Check, Calendar, Key } from "lucide-react";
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

const NotificationCenter = () => {
    const navigate = useNavigate();
    const notifications = [
        {
            id: 1,
            title: "Booking Confirmed",
            desc: "Your rental for Sony Camera matches provided dates.",
            time: "2m ago",
            icon: Check,
            color: "text-green-500"
        },
        {
            id: 2,
            title: "Key Exchange Reminder",
            desc: "Meet lender at 2:00 PM tomorrow.",
            time: "1h ago",
            icon: Key,
            color: "text-amber-500"
        },
        {
            id: 3,
            title: "New Wishlist Match",
            desc: "A 'Drone' matching your alert was just listed!",
            time: "3h ago",
            icon: Bell,
            color: "text-blue-500"
        }
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5 text-muted-foreground" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-[300px] overflow-y-auto">
                    {notifications.map((n) => (
                        <DropdownMenuItem key={n.id} className="flex items-start gap-3 p-3 cursor-pointer">
                            <div className={`mt-0.5 ${n.color}`}>
                                <n.icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                                <p className="font-medium text-sm leading-none mb-1">{n.title}</p>
                                <p className="text-xs text-muted-foreground leading-snug">{n.desc}</p>
                                <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                            </div>
                        </DropdownMenuItem>
                    ))}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className="justify-center text-primary font-medium cursor-pointer"
                    onClick={() => navigate('/dashboard')}
                >
                    View All Activity
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default NotificationCenter;
