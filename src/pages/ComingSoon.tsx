import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Construction } from "lucide-react";

const ComingSoon = () => {
    const navigate = useNavigate();

    return (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 animate-pulse">
                <Construction className="w-10 h-10" />
            </div>

            <h1 className="text-4xl font-bold mb-4">Coming Soon</h1>
            <p className="text-muted-foreground text-lg max-w-md mb-8">
                We're hard at work building this feature! Check back soon for updates on your account management tools.
            </p>

            <div className="flex gap-4">
                <Button onClick={() => navigate(-1)} variant="outline">
                    Go Back
                </Button>
                <Button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </Button>
            </div>
        </div>
    );
};

export default ComingSoon;
