import {
    LayoutDashboard,
    Users,
    ShieldCheck,
    ShoppingBag,
    List,
    Layers,
    Truck,
    Calendar,
    CreditCard,
    DollarSign,
    Gavel,
    AlertTriangle,
    Star,
    Tag,
    FileText,
    Bell,
    Settings,
    Lock,
    BarChart3,
    Globe
} from "lucide-react";

export interface AdminNavItem {
    title: string;
    href: string;
    icon: any;
    variant?: "default" | "ghost";
    submenu?: { title: string; href: string }[];
}

export interface AdminNavGroup {
    title: string;
    items: AdminNavItem[];
}

export const adminNavigation: AdminNavGroup[] = [
    {
        title: "Overview",
        items: [
            {
                title: "Dashboard",
                href: "/admin",
                icon: LayoutDashboard,
            },
            {
                title: "Analytics & Reports",
                href: "/admin/analytics",
                icon: BarChart3,
            },
        ],
    },
    {
        title: "User & Trust",
        items: [
            {
                title: "User Management",
                href: "/admin/users",
                icon: Users,
            },
            {
                title: "Lister Verification",
                href: "/admin/users/listers",
                icon: ShieldCheck,
            },
        ],
    },
    {
        title: "Inventory & Operations",
        items: [
            {
                title: "All Listings",
                href: "/admin/listings",
                icon: List,
            },
            {
                title: "Categories",
                href: "/admin/categories",
                icon: Layers,
            },
            {
                title: "Rental Orders",
                href: "/admin/orders",
                icon: ShoppingBag,
            },
            {
                title: "Availability",
                href: "/admin/calendar",
                icon: Calendar,
            },
            {
                title: "Logistics & Delivery",
                href: "/admin/logistics",
                icon: Truck,
            },
        ],
    },
    {
        title: "Finance & Risk",
        items: [
            {
                title: "Transactions",
                href: "/admin/finance/transactions",
                icon: CreditCard,
            },
            {
                title: "Payouts",
                href: "/admin/finance/payouts",
                icon: DollarSign,
            },
            {
                title: "Security Deposits",
                href: "/admin/finance/deposits",
                icon: Lock,
            },
            {
                title: "Insurance Claims",
                href: "/admin/insurance",
                icon: ShieldCheck,
            },
        ],
    },
    {
        title: "Support & Reviews",
        items: [
            {
                title: "Disputes",
                href: "/admin/disputes",
                icon: Gavel,
            },
            {
                title: "Damage Reports",
                href: "/admin/damage-reports",
                icon: AlertTriangle,
            },
            {
                title: "Reviews",
                href: "/admin/reviews",
                icon: Star,
            },
        ],
    },
    {
        title: "System & Marketing",
        items: [
            {
                title: "Promotions & Coupons",
                href: "/admin/marketing",
                icon: Tag,
            },
            {
                title: "CMS / Content",
                href: "/admin/cms",
                icon: FileText,
            },
            {
                title: "Notifications",
                href: "/admin/notifications",
                icon: Bell,
            },
            {
                title: "Settings & Roles",
                href: "/admin/settings",
                icon: Settings,
            },
        ],
    },
];
