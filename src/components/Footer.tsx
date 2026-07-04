import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const { toast } = useToast();
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Logo className="h-12" />
            </Link>

            <p className="text-background/70 mb-6 leading-relaxed">
              Pakistan's trusted peer-to-peer rental marketplace. Rent smarter, not harder.
            </p>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            <div className="bg-background/5 p-6 rounded-xl border border-background/10">
              <h5 className="font-semibold mb-2">Stay Updated</h5>
              <p className="text-xs text-background/60 mb-4">Get the latest rentals and deals directly in your inbox.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-background/10 border-none rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-primary text-background placeholder:text-background/40"
                />
                <button
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    if (input.value && input.value.includes('@')) {
                      console.log("Subscribing:", input.value);
                      toast({
                        title: "Subscribed!",
                        description: `You've subscribed with ${input.value}.`,
                      });
                      input.value = "";
                    } else {
                      toast({
                        variant: "destructive",
                        title: "Invalid Email",
                        description: "Please enter a valid email address containing '@'.",
                      });
                    }
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/categories" className="text-background/70 hover:text-primary transition-colors">Browse Categories</Link></li>
              <li><Link to="/how-it-works" className="text-background/70 hover:text-primary transition-colors">How It Works</Link></li>
              <li><Link to="/list-item" className="text-background/70 hover:text-primary transition-colors">List an Item</Link></li>
              <li><Link to="/pricing" className="text-background/70 hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link to="/trust" className="text-background/70 hover:text-primary transition-colors">Trust & Safety</Link></li>
            </ul>

          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/customer-service" className="text-background/70 hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link to="/faq" className="text-background/70 hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link to="/customer-service" className="text-background/70 hover:text-primary transition-colors">Dispute Resolution</Link></li>
              <li><Link to="/terms" className="text-background/70 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-background/70 hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>

          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+923001234567" className="text-background/70 hover:text-primary transition-colors">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:aroonanoor2453@gamil.com" className="text-background/70 hover:text-primary transition-colors">
                  aroonanoor2453@gamil.com
                </a>
              </li>
            </ul>
          </div>
        </div>



        {/* Bottom Bar */}

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2024 LeaseWise. All rights reserved. <Link to="/architecture-demo" className="hover:text-primary transition-colors ml-4 opacity-50">Dev: Arch Demo</Link>
          </p>
          <div className="flex items-center gap-6">
            <span className="text-background/50 text-sm">Payments secured by:</span>
            <div className="flex gap-4 text-background/70 font-semibold text-sm">
              <span>Easypaisa</span>
              <span>JazzCash</span>
              <span>Visa</span>
              <span>Mastercard</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;