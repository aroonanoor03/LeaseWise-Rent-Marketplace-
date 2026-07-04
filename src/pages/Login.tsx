import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import { Eye, EyeOff, Facebook, ShieldCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { toast } = useToast();
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        // Validation
        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            setIsLoading(false);
            return;
        }

        try {
            // Determine role BEFORE login based on email patterns
            const emailLower = email.toLowerCase();
            let role = 'RENTER';
            let redirectPath = "/dashboard";

            if (emailLower === 'admin@leasewise.pk' || emailLower === 'aroonanoor@gmail.com') {
                role = 'ADMIN';
                redirectPath = "/admin";
            } else if (emailLower.includes('lister')) {
                // Simulating Lister detection
                role = 'LISTER';
                // TODO: redirectPath = "/lister-dashboard";
                redirectPath = "/dashboard";
            } else {
                redirectPath = "/";
            }

            // Perform login
            const result = await login(email, password);

            if (result.success) {
                toast({
                    title: "Signed in successfully",
                    description: `Welcome back! Redirecting to ${role.charAt(0) + role.slice(1).toLowerCase()} Dashboard...`,
                });

                // Navigate with slight delay for UX
                setTimeout(() => {
                    navigate(redirectPath);
                }, 500);
            } else {
                setError(result.error || "Invalid email or password");
            }

        } catch (error) {
            console.error(error);
            setError("Something went wrong. Please try again.");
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
                <h1 className="text-2xl font-semibold text-foreground mb-6 text-center">Login to Continue</h1>

                {error && (
                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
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
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-foreground">
                                Password
                            </label>
                            <Link to="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                                Forgot Password?
                            </Link>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                placeholder="Enter your password"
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
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="remember"
                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                            Remember me
                        </label>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base rounded-lg shadow-md transition-all"
                    >
                        {isLoading ? "Logging in..." : "Login to Continue"}
                    </Button>
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border/60" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground font-medium">Or continue with</span>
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
                    <button className="flex items-center justify-center gap-2 w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground py-2.5 rounded-lg text-sm font-medium transition-colors">
                        <Facebook className="w-5 h-5 text-[#1877F2]" fill="currentColor" />
                        Facebook
                    </button>
                    <button className="flex items-center justify-center gap-2 w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground py-2.5 rounded-lg text-sm font-medium transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-.68-.32-1.42-.66-2.35-.66s-1.7.35-2.43.66c-1.02.48-1.92.56-2.9.04-3.1-1.63-5.23-7.5-2.18-11.89C5.3 7.02 7.07 6.1 8.35 6.14c.91.03 1.62.43 2.19.43.5 0 1.48-.56 2.5-.48 1.05.08 2.04.53 2.76 1.3-.08.05-1.66 1.03-1.66 3.36 0 2.7 2.22 3.59 2.27 3.61-.03.11-.35 1.34-1.22 2.62-.73 1.08-1.5 2.15-2.14 2.3zM12.03 3.97c.56-.73.96-1.74.85-2.76-.9.04-1.96.63-2.57 1.38-.56.68-.99 1.68-.87 2.66.98.08 1.95-.5 2.59-1.28z" />
                        </svg>
                        Apple
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        New to LeaseWise?{" "}
                        <Link to="/register" className="text-primary hover:underline font-semibold">
                            Create an account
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
                    This page is protected by reCAPTCHA and subject to the Privacy Policy and Terms of Service.
                </p>
            </div>
        </div>
    );
};

export default Login;
