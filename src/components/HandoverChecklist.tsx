import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Camera } from "lucide-react";

const HandoverChecklist = () => {
    const [items, setItems] = useState([
        { id: "1", label: "Item matches description", checked: false },
        { id: "2", label: "No visible damage (scratches/dents)", checked: false },
        { id: "3", label: "All accessories included (cables, bag)", checked: false },
        { id: "4", label: "Device powers on/functions correctly", checked: false },
    ]);

    const allChecked = items.every(i => i.checked);

    const toggle = (id: string) => {
        setItems(items.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
    };

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Item Handover Checklist</CardTitle>
                <CardDescription>Verify item condition before exchange.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                        <Checkbox id={item.id} checked={item.checked} onCheckedChange={() => toggle(item.id)} />
                        <Label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {item.label}
                        </Label>
                    </div>
                ))}

                <div className="pt-4">
                    <Button variant="outline" className="w-full gap-2 mb-2">
                        <Camera className="w-4 h-4" />
                        Upload Photo Evidence
                    </Button>
                    <Button className="w-full" disabled={!allChecked}>
                        Confirm Handover
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default HandoverChecklist;
