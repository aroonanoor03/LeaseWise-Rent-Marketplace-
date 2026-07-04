import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";

const mockListings = [
    { id: 1, title: "Canon EOS R5 Kit", dailyRate: 5000, status: "Active", views: 124, earnings: 45000 },
    { id: 2, title: "Camping Tent (4 Person)", dailyRate: 1500, status: "Rented", views: 89, earnings: 12000 },
    { id: 3, title: "Gaming Laptop RTX 3080", dailyRate: 3500, status: "Inactive", views: 45, earnings: 0 },
];

const UserListings = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-neutral-900">My Listings</h1>
                    <p className="text-neutral-500">Manage your items and track performance.</p>
                </div>
                <Link to="/list-item">
                    <Button className="gap-2">
                        <Plus size={16} /> Add New Listing
                    </Button>
                </Link>
            </div>

            <Card className="border-none shadow-sm ring-1 ring-slate-200/50">
                <CardHeader>
                    <CardTitle>Your Inventory</CardTitle>
                    <CardDescription>You have {mockListings.length} items listed.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Daily Rate</TableHead>
                                <TableHead>Views</TableHead>
                                <TableHead>Total Earnings</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockListings.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.title}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Active' ? 'default' : item.status === 'Rented' ? 'secondary' : 'outline'} className={
                                            item.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' :
                                                item.status === 'Rented' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' : ''
                                        }>
                                            {item.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>Rs. {item.dailyRate}</TableCell>
                                    <TableCell>{item.views}</TableCell>
                                    <TableCell className="font-bold text-green-600">Rs. {item.earnings}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8"><Eye size={16} /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8"><Edit size={16} /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"><Trash2 size={16} /></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default UserListings;
