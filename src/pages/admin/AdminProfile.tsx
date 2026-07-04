import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { authService } from "@/services/authService";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

const AdminProfile = () => {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [lastUpdated, setLastUpdated] = useState("Not updated recently");
    const [avatarUrl, setAvatarUrl] = useState("https://github.com/shadcn.png");
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Password Dialog State
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
    const [passwordData, setPasswordData] = useState({
        current: "",
        new: "",
        confirm: ""
    });

    const [formData, setFormData] = useState({
        displayName: "",
        email: "",
        role: "ADMIN",
        phone: ""
    });

    const loadProfile = async () => {
        setIsLoading(true);
        try {
            const data = await authService.getProfile();
            setFormData({
                displayName: data.username || "",
                email: data.email || "",
                role: data.role || "ADMIN",
                phone: data.phone_number || ""
            });
            if (data.avatar) {
                const fullAvatarUrl = data.avatar.startsWith('http') ? data.avatar : `http://localhost:8000${data.avatar}`;
                setAvatarUrl(fullAvatarUrl);
            }
        } catch (err) {
            console.error("Failed to load profile:", err);
            toast({
                title: "Error",
                description: "Failed to load profile information from the backend.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadProfile();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const payload = new FormData();
            payload.append("username", formData.displayName);
            payload.append("email", formData.email);
            payload.append("phone_number", formData.phone);

            const updatedUser = await authService.updateProfile(payload);
            
            toast({
                title: "Profile Updated",
                description: "Your profile information has been saved successfully.",
            });

            setLastUpdated("Just now");
            // Notify layout to update sidebar details
            window.dispatchEvent(new Event('profile-update'));
        } catch (err: any) {
            console.error("Failed to save profile:", err);
            const msg = err.response?.data?.username || err.response?.data?.email || "Failed to update profile information.";
            toast({
                title: "Error",
                description: Array.isArray(msg) ? msg[0] : msg,
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Create a fake local URL for preview
            const url = URL.createObjectURL(file);
            setAvatarUrl(url);

            const payload = new FormData();
            payload.append("avatar", file);

            try {
                setIsLoading(true);
                const updatedUser = await authService.updateProfile(payload);
                if (updatedUser.avatar) {
                    const fullUrl = updatedUser.avatar.startsWith('http') ? updatedUser.avatar : `http://localhost:8000${updatedUser.avatar}`;
                    setAvatarUrl(fullUrl);
                }
                toast({
                    title: "Avatar Updated",
                    description: "Your new profile picture has been saved successfully.",
                });
                // Notify layout to update sidebar avatar
                window.dispatchEvent(new Event('profile-update'));
            } catch (err) {
                console.error("Failed to upload avatar:", err);
                toast({
                    title: "Error",
                    description: "Failed to upload profile picture to the backend.",
                    variant: "destructive"
                });
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };

    const submitPasswordChange = () => {
        if (passwordData.new !== passwordData.confirm) {
            toast({
                title: "Error",
                description: "New passwords do not match.",
                variant: "destructive"
            });
            return;
        }

        // Mock success
        toast({
            title: "Password Changed",
            description: "Your password has been updated securely.",
        });
        setIsPasswordDialogOpen(false);
        setPasswordData({ current: "", new: "", confirm: "" });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-[#101828]">Profile</h1>
                <p className="text-muted-foreground mt-2">
                    Manage your personal information and security settings.
                </p>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Avatar & Role */}
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Your Avatar</CardTitle>
                        <CardDescription>
                            This is your public display image.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center pt-6 pb-8">
                        <Avatar 
                            className="h-32 w-32 border-4 border-slate-100 mb-6 cursor-pointer hover:opacity-90 hover:scale-105 transition-all duration-200"
                            onClick={handleAvatarClick}
                        >
                            <AvatarImage src={avatarUrl} className="object-cover" />
                            <AvatarFallback>AD</AvatarFallback>
                        </Avatar>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                        <Button variant="outline" className="w-full max-w-[200px]" onClick={handleAvatarClick}>
                            Change Avatar
                        </Button>
                    </CardContent>
                </Card>

                {/* Right Column: Personal Info Form */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>
                            Update your contact details and display name.
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSave}>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="displayName">Display Name</Label>
                                    <Input
                                        id="displayName"
                                        name="displayName"
                                        value={formData.displayName}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role</Label>
                                    <Input
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        disabled
                                        className="bg-muted text-muted-foreground"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between border-t px-6 py-4">
                            <p className="text-sm text-muted-foreground">
                                Last updated: {lastUpdated}
                            </p>
                            <Button type="submit" disabled={isLoading}>
                                {isLoading ? "Saving..." : "Save Changes"}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>

            {/* Security Section (Optional placeholder) */}
            <Card>
                <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>
                        Manage your password and 2FA settings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="secondary">Change Password</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Change Password</DialogTitle>
                                <DialogDescription>
                                    Make sure your new password is secure.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="current" className="text-right">
                                        Current
                                    </Label>
                                    <Input
                                        id="current"
                                        name="current"
                                        type="password"
                                        value={passwordData.current}
                                        onChange={handlePasswordChange}
                                        className="col-span-3"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="new" className="text-right">
                                        New
                                    </Label>
                                    <Input
                                        id="new"
                                        name="new"
                                        type="password"
                                        value={passwordData.new}
                                        onChange={handlePasswordChange}
                                        className="col-span-3"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="confirm" className="text-right">
                                        Confirm
                                    </Label>
                                    <Input
                                        id="confirm"
                                        name="confirm"
                                        type="password"
                                        value={passwordData.confirm}
                                        onChange={handlePasswordChange}
                                        className="col-span-3"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" onClick={submitPasswordChange}>Save password</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminProfile;
