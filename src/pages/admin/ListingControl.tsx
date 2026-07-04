import { useState } from "react";
import {
    Search,
    Filter,
    MoreHorizontal,
    CheckCircle,
    XCircle,
    Eye,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock Data
const MOCK_LISTINGS = [
    {
        id: "LST-001",
        title: "Sony Alpha a7 III Camera Kit",
        owner: "Ahmed Khan",
        category: "Electronics",
        price: "Rs. 5,000/day",
        status: "pending", // pending, active, rejected, drafts
        submitted: "2024-03-10",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: "LST-002",
        title: "Honda Civic 2022 - Black",
        owner: "RentACar PK",
        category: "Vehicles",
        price: "Rs. 12,000/day",
        status: "active",
        submitted: "2024-03-08",
        image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: "LST-003",
        title: "Marquee Tent - 50 Person",
        owner: "EventPro Services",
        category: "Events",
        price: "Rs. 15,000/event",
        status: "rejected",
        submitted: "2024-03-09",
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: "LST-004",
        title: "Gaming Laptop - RTX 3060",
        owner: "TechHub Lahore",
        category: "Electronics",
        price: "Rs. 3,500/day",
        status: "pending",
        submitted: "2024-03-11",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: "LST-005",
        title: "Drill Machine Heavy Duty",
        owner: "ToolMaster",
        category: "Tools",
        price: "Rs. 800/day",
        status: "active",
        submitted: "2024-03-01",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000"
    }
];

const ListingControl = () => {
    const [listings, setListings] = useState(MOCK_LISTINGS);
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const handleAction = (id: string, action: 'approve' | 'reject') => {
        setListings(prev => prev.map(item => {
            if (item.id === id) {
                return { ...item, status: action === 'approve' ? 'active' : 'rejected' };
            }
            return item;
        }));
    };

    const filteredListings = listings.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.owner.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = statusFilter === "all" ? true : item.status === statusFilter;
        return matchesSearch && matchesFilter;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "bg-green-100 text-green-700 hover:bg-green-100";
            case "pending": return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";
            case "rejected": return "bg-red-100 text-red-700 hover:bg-red-100";
            default: return "bg-slate-100 text-slate-700";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-[#1C1E23]">Listing Control</h1>
                    <p className="text-slate-500 mt-1">Review, approve, and manage marketplace listings.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Filter size={16} /> Filter
                    </Button>
                    <Button className="bg-[#121358] hover:bg-[#232F72] text-white gap-2">
                        <Eye size={16} /> View Live Site
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{listings.filter(l => l.status === 'pending').length}</div>
                        <p className="text-xs text-muted-foreground">Requires immediate attention</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{listings.filter(l => l.status === 'active').length}</div>
                        <p className="text-xs text-muted-foreground">Currently live on platform</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Rejected</CardTitle>
                        <XCircle className="h-4 w-4 text-red-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{listings.filter(l => l.status === 'rejected').length}</div>
                        <p className="text-xs text-muted-foreground">Due to policy violations</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="border-b bg-gray-50/50">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setStatusFilter}>
                            <TabsList>
                                <TabsTrigger value="all">All Listings</TabsTrigger>
                                <TabsTrigger value="pending" className="text-yellow-700 data-[state=active]:bg-yellow-100">Pending</TabsTrigger>
                                <TabsTrigger value="active" className="text-green-700 data-[state=active]:bg-green-100">Active</TabsTrigger>
                                <TabsTrigger value="rejected" className="text-red-700 data-[state=active]:bg-red-100">Rejected</TabsTrigger>
                            </TabsList>
                        </Tabs>
                        <div className="relative w-full sm:w-72">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                            <Input
                                placeholder="Search listings or owners..."
                                className="pl-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[300px]">Listing Details</TableHead>
                                <TableHead>Owner</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredListings.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-slate-500">
                                        No listings found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredListings.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="h-12 w-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                                                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-slate-900">{item.title}</div>
                                                    <div className="text-xs text-slate-500">ID: {item.id} • {item.submitted}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">{item.owner}</div>
                                        </TableCell>
                                        <TableCell>{item.category}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={`border-0 capitalize ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-medium">{item.price}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>View Details</DropdownMenuItem>
                                                    <DropdownMenuItem>Contact Owner</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    {item.status === 'pending' || item.status === 'rejected' ? (
                                                        <DropdownMenuItem
                                                            className="text-green-600 focus:text-green-700"
                                                            onClick={() => handleAction(item.id, 'approve')}
                                                        >
                                                            <CheckCircle className="mr-2 h-4 w-4" /> Approve Listing
                                                        </DropdownMenuItem>
                                                    ) : null}
                                                    {item.status === 'pending' || item.status === 'active' ? (
                                                        <DropdownMenuItem
                                                            className="text-red-600 focus:text-red-700"
                                                            onClick={() => handleAction(item.id, 'reject')}
                                                        >
                                                            <XCircle className="mr-2 h-4 w-4" /> Reject Listing
                                                        </DropdownMenuItem>
                                                    ) : null}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default ListingControl;
