import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    view?: "language" | "currency";
}

const SettingsModal = ({ isOpen, onClose, view = "language" }: SettingsModalProps) => {
    const [language, setLanguage] = useState("en");
    const [currency, setCurrency] = useState("usd");

    const languages = [
        { id: "en", label: "English - EN" },
        { id: "es", label: "español - ES - Traducción" },
        { id: "ar", label: "العربية - AR - الترجمة" },
        { id: "de", label: "Deutsch - DE - Übersetzung" },
        { id: "he", label: "עברית - HE - תרגום" },
        { id: "ko", label: "한국어 - KO - 번역" },
        { id: "pt", label: "português - PT - Tradução" },
        { id: "zh-s", label: "中文 (简体) - ZH - 翻译" },
        { id: "zh-t", label: "中文 (繁體) - ZH - 翻譯" },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] bg-white text-foreground max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{view === "language" ? "Language Settings" : "Currency Settings"}</DialogTitle>
                    <DialogDescription>
                        {view === "language"
                            ? "Select the language you prefer for browsing, shopping, and communications."
                            : "Select the currency you want to shop with."}
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    {view === "language" ? (
                        <div className="space-y-2">
                            <Select value={language} onValueChange={setLanguage}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Language" />
                                </SelectTrigger>
                                <SelectContent>
                                    {languages.map((lang) => (
                                        <SelectItem key={lang.id} value={lang.id}>
                                            {lang.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <Select value={currency} onValueChange={setCurrency}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Currency" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="usd">$ - USD - US Dollar (Default)</SelectItem>
                                    <SelectItem value="pkr">PKR - Pakistani Rupee</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button className="bg-yellow-400 text-black hover:bg-yellow-500" onClick={onClose}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default SettingsModal;
