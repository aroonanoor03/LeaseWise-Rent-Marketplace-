import { Menu, X, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import HelpSettingsMenu from "@/components/HelpSettingsMenu";
import NotificationCenter from "@/components/NotificationCenter";
import Logo from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20 gap-8">
          <div className="flex items-center gap-12">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <Logo className="h-12" />
            </Link>


            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/categories" className="text-muted-foreground hover:text-primary transition-colors font-medium whitespace-nowrap">
                Categories
              </Link>
              <Link to="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors font-medium whitespace-nowrap">
                How It Works
              </Link>
              <Link to="/trust" className="text-muted-foreground hover:text-primary transition-colors font-medium whitespace-nowrap">
                Trust & Safety
              </Link>
              <Link to="/list-item" className="text-muted-foreground hover:text-primary transition-colors font-medium whitespace-nowrap">
                List an Item
              </Link>

            </nav>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6 pl-4">
            <NotificationCenter />
            <HelpSettingsMenu />


            {/* Returns & Orders */}
            <Link to="/orders" className="flex flex-col leading-none text-muted-foreground hover:text-primary transition-colors">
              <span className="text-xs">Returns</span>
              <span className="font-bold text-sm">& Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="flex items-end gap-1 text-muted-foreground hover:text-primary transition-colors relative group">
              <div className="relative">
                <ShoppingCart className="w-8 h-8" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-1.5 rounded-full min-w-[1.2rem] h-[1.2rem] flex items-center justify-center border-2 border-background">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="font-bold text-sm mb-1 hidden lg:block">Cart</span>
            </Link>



            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium hidden lg:block">Hello, {user}</span>
                <Button variant="outline" onClick={handleLogout} className="border-primary/20 hover:border-primary hover:bg-primary/5">
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="outline" className="border-primary/20 hover:border-primary hover:bg-primary/5">
                  Sign In
                </Button>
              </Link>
            )}

            <Link to="/categories">
              <Button className="bg-primary hover:bg-primary/90 shadow-lg">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              <Link to="/categories" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Browse Categories
              </Link>
              <Link to="/how-it-works" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                How It Works
              </Link>
              <Link to="/trust" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Trust & Safety
              </Link>
              <Link to="/list-item" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                List an Item
              </Link>

              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                {isAuthenticated ? (
                  <Button variant="outline" className="w-full" onClick={handleLogout}>Sign Out</Button>
                ) : (
                  <Link to="/login" className="w-full">
                    <Button variant="outline" className="w-full">Sign In</Button>
                  </Link>
                )}
                <Link to="/categories" className="w-full">
                  <Button className="w-full bg-primary">Get Started</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;