import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { authService } from "@/services/authService";
import Logo from "@/components/Logo";
import { Eye, EyeOff, Facebook, ShieldCheck, AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { toast } = useToast();
    const { login } = useAuth(); // We'll simulate auto-login or just redirect to login

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        // Basic Validation
        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            setIsLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setIsLoading(false);
            return;
        }

        try {
            // Real API Call via authService
            await authService.register({
                username: name.toLowerCase().replace(/\s/g, '_'), // Generate username from name
                name: name,
                email: email,
                password: password
            });

            toast({
                title: "Account created successfully",
                description: "You can now sign in with your new account.",
            });

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error: any) {
            console.error("Registration Error:", error);

            // DEBUGGING: Show full error details in the UI
            let debugMsg = "";
            if (error.response) {
                debugMsg = `Status: ${error.response.status} - ${JSON.stringify(error.response.data)}`;
            } else if (error.request) {
                debugMsg = "No response received from server (Network Error?)";
            } else {
                debugMsg = error.message;
            }

            setError(`Debug Error: ${debugMsg}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center py-8 px-4">
            <Link to="/" className="mb-8">
                <Logo className="h-12 text-foreground" />
            </Link>

            <div className="w-full max-w-[400px] bg-card border border-border rounded-xl p-8 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                    <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors p-1 -ml-2">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-2xl font-semibold text-foreground">Create Account</h1>
                </div>

                {error && (
                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground block">
                            Your Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="First and last name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2.5 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-background"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground block">
                            Email or Phone Number
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Enter your email or phone number"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2.5 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-background"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                placeholder="At least 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2.5 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-background pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                        <p className="text-[11px] text-muted-foreground">Passwords must be at least 8 characters.</p>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground">
                            Re-enter Password
                        </label>
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2.5 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-background"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base rounded-lg shadow-md transition-all mt-2"
                    >
                        {isLoading ? "Creating Account..." : "Create your LeaseWise account"}
                    </Button>
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border/60" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground font-medium">Or register with</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    <button className="flex items-center justify-center gap-2 w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground py-2.5 rounded-lg text-sm font-medium transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Google
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary hover:underline font-semibold">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>

            <div className="w-full max-w-[400px] mt-8 text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Your information is securely encrypted</span>
                </div>
                <p className="text-[10px] text-muted-foreground/60">
                    By creating an account, you agree to LeaseWise's Conditions of Use and Privacy Notice.
                </p>
            </div>
        </div>
    );
};

export default Register;
