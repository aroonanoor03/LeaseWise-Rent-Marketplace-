import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, User as UserIcon, Lock, Smartphone, Upload } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const UserProfile = () => {
    const { user } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const frontIdRef = useRef<HTMLInputElement>(null);
    const backIdRef = useRef<HTMLInputElement>(null);

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [frontIdPreview, setFrontIdPreview] = useState<string | null>(null);
    const [backIdPreview, setBackIdPreview] = useState<string | null>(null);

    const handleAvatarClick = () => fileInputRef.current?.click();
    const handleFrontIdClick = () => frontIdRef.current?.click();
    const handleBackIdClick = () => backIdRef.current?.click();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, setPreview: (url: string) => void) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            // TODO: Upload to backend here
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-heading text-neutral-900">Account Settings</h1>
                <p className="text-neutral-500">Manage your profile, security, and verification.</p>
            </div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="mb-6 w-full md:w-auto grid grid-cols-3 md:inline-flex">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="verification">Verification</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>

                {/* PROFILE TAB */}
                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Update your contact details and address.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 mb-4">
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, setAvatarPreview)}
                                />
                                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden relative border border-slate-200">
                                    {avatarPreview ? (
                                        <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <UserIcon size={40} />
                                    )}
                                </div>
                                <Button variant="outline" size="sm" onClick={handleAvatarClick}>Change Avatar</Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Full Name</Label>
                                    <Input
                                        defaultValue={user?.name || ""}
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input
                                        defaultValue={user?.email || ""}
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Phone Number</Label>
                                    <Input placeholder="+92 300 1234567" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Location</Label>
                                    <Input placeholder="Lahore, Pakistan" />
                                </div>
                            </div>
                            <div className="flex justify-end mt-4">
                                <Button>Save Changes</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* VERIFICATION TAB */}
                <TabsContent value="verification">
                    <Card>
                        <CardHeader>
                            <CardTitle>ID Verification</CardTitle>
                            <CardDescription>Verify your identity to unlock lending controls.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-4 p-4 bg-yellow-50 text-yellow-800 rounded-lg border border-yellow-200">
                                <ShieldCheck className="h-6 w-6" />
                                <div>
                                    <p className="font-semibold">Verification Pending</p>
                                    <p className="text-sm opacity-80">Please upload your CNIC/Passport to verify your account.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Front ID */}
                                <div
                                    className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative overflow-hidden h-48"
                                    onClick={handleFrontIdClick}
                                >
                                    <input
                                        type="file"
                                        ref={frontIdRef}
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(e, setFrontIdPreview)}
                                    />
                                    {frontIdPreview ? (
                                        <img src={frontIdPreview} alt="Front ID" className="absolute inset-0 w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-3">
                                                <Upload size={24} />
                                            </div>
                                            <h4 className="font-medium text-slate-900">Upload Front of ID</h4>
                                            <p className="text-xs text-slate-500 mt-1">PNG, JPG or PDF up to 5MB</p>
                                        </>
                                    )}
                                </div>

                                {/* Back ID */}
                                <div
                                    className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative overflow-hidden h-48"
                                    onClick={handleBackIdClick}
                                >
                                    <input
                                        type="file"
                                        ref={backIdRef}
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(e, setBackIdPreview)}
                                    />
                                    {backIdPreview ? (
                                        <img src={backIdPreview} alt="Back ID" className="absolute inset-0 w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-3">
                                                <Upload size={24} />
                                            </div>
                                            <h4 className="font-medium text-slate-900">Upload Back of ID</h4>
                                            <p className="text-xs text-slate-500 mt-1">PNG, JPG or PDF up to 5MB</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            <Button className="w-full">Submit for Verification</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* SECURITY TAB */}
                <TabsContent value="security">
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Password</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Current Password</Label>
                                    <Input type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label>New Password</Label>
                                    <Input type="password" />
                                </div>
                                <Button>Update Password</Button>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Two-Factor Authentication</CardTitle>
                                <CardDescription>Add an extra layer of security to your account.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-slate-100 rounded-full">
                                            <Smartphone className="h-5 w-5 text-slate-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Authenticator App</p>
                                            <p className="text-sm text-slate-500">Secure your account with TOTP.</p>
                                        </div>
                                    </div>
                                    <Button variant="outline">Setup</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* NOTIFICATIONS TAB */}
                <TabsContent value="notifications">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>Manage how we communicate with you.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="font-medium text-slate-900">Email Notifications</h3>
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div>
                                        <p className="font-medium">Marketing Emails</p>
                                        <p className="text-sm text-slate-500">Receive offers, promotions, and news.</p>
                                    </div>
                                    <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                        <input type="checkbox" name="marketing" id="marketing" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-300 checked:right-0 checked:border-green-500" />
                                        <label htmlFor="marketing" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer"></label>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div>
                                        <p className="font-medium">Activity Alerts</p>
                                        <p className="text-sm text-slate-500">Notify me about rentals, returns, and messages.</p>
                                    </div>
                                    <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                        <input type="checkbox" name="activity" id="activity" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-300 checked:right-0 checked:border-green-500" />
                                        <label htmlFor="activity" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer"></label>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-medium text-slate-900">Push Notifications</h3>
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div>
                                        <p className="font-medium">Desktop Notifications</p>
                                        <p className="text-sm text-slate-500">Show popups when browser is open.</p>
                                    </div>
                                    <Button variant="outline" size="sm">Enable</Button>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button>Save Preferences</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default UserProfile;
