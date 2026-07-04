import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HelpCircle, User, LogOut, Globe, Flag, LifeBuoy, Settings } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const HelpSettingsMenu = () => {
    const [language, setLanguage] = useState("English");
    const [country, setCountry] = useState("Pakistan");

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <span className="sr-only">Help & Settings</span>
                    <Settings className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5 text-sm font-semibold">Help & Settings</div>
                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                    <Link to="/account" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Your Account</span>
                    </Link>
                </DropdownMenuItem>

                {/* Language Selector */}
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Globe className="mr-2 h-4 w-4" />
                        <span>{language}</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuCheckboxItem checked={language === 'English'} onCheckedChange={() => setLanguage('English')}>
                            English
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked={language === 'Urdu'} onCheckedChange={() => setLanguage('Urdu')}>
                            Urdu - اردو
                        </DropdownMenuCheckboxItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>

                {/* Country Selector */}
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Flag className="mr-2 h-4 w-4" />
                        <span>{country}</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuCheckboxItem checked={country === 'Pakistan'} onCheckedChange={() => setCountry('Pakistan')}>
                            Pakistan
                        </DropdownMenuCheckboxItem>

                    </DropdownMenuSubContent>
                </DropdownMenuSub>

                <DropdownMenuItem asChild>
                    <Link to="/customer-service" className="cursor-pointer">
                        <LifeBuoy className="mr-2 h-4 w-4" />
                        <span>Customer Service</span>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500 focus:text-red-500 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default HelpSettingsMenu;
