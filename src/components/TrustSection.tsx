import { Shield, Lock, BadgeCheck, Wallet, HeadphonesIcon, FileCheck } from "lucide-react";

const trustFeatures = [
  {
    icon: BadgeCheck,
    title: "CNIC Verified Lenders",
    description: "Every lender undergoes national ID verification. Look for the verified badge for extra peace of mind.",
    highlight: true,
  },
  {
    icon: Lock,
    title: "Secure Escrow Payments",
    description: "Your payment is held safely until you receive and approve the item. No risk, full protection.",
    highlight: false,
  },
  {
    icon: Shield,
    title: "Damage Protection",
    description: "Optional low-cost coverage protects against accidental damage. Rent worry-free.",
    highlight: false,
  },
  {
    icon: Wallet,
    title: "Local Payment Methods",
    description: "Pay with Easypaisa, JazzCash, bank transfer, or card. All transactions in PKR.",
    highlight: false,
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Our dedicated team is here to help with any questions or disputes. Always reachable.",
    highlight: false,
  },
  {
    icon: FileCheck,
    title: "Photo Documentation",
    description: "In-app photo evidence before and after rentals. Full transparency for both parties.",
    highlight: false,
  },
];

const TrustSection = () => {
  return (
    <section id="trust" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              Trust & Security
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Your Safety is Our <span className="text-primary">Top Priority</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              LeaseWise is built on a foundation of trust. We've implemented multiple layers of verification and protection so you can rent with complete confidence.
            </p>

            {/* Trust Metrics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card rounded-xl p-5 border border-border">
                <div className="text-3xl font-heading font-bold text-primary mb-1">99.2%</div>
                <div className="text-muted-foreground text-sm">Successful Transactions</div>
              </div>
              <div className="bg-card rounded-xl p-5 border border-border">
                <div className="text-3xl font-heading font-bold text-accent mb-1">&lt;2hrs</div>
                <div className="text-muted-foreground text-sm">Avg. Dispute Resolution</div>
              </div>
              <div className="bg-card rounded-xl p-5 border border-border">
                <div className="text-3xl font-heading font-bold text-primary mb-1">100%</div>
                <div className="text-muted-foreground text-sm">Escrow Protected</div>
              </div>
              <div className="bg-card rounded-xl p-5 border border-border">
                <div className="text-3xl font-heading font-bold text-accent mb-1">15K+</div>
                <div className="text-muted-foreground text-sm">Verified Lenders</div>
              </div>
            </div>
          </div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {trustFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`relative p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                  feature.highlight 
                    ? "bg-primary text-primary-foreground border-primary shadow-glow" 
                    : "bg-card text-foreground border-border hover:border-primary/30"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  feature.highlight 
                    ? "bg-primary-foreground/20" 
                    : "bg-primary/10"
                }`}>
                  <feature.icon className={`w-6 h-6 ${feature.highlight ? "text-primary-foreground" : "text-primary"}`} />
                </div>
                <h3 className={`font-heading font-semibold text-lg mb-2 ${
                  feature.highlight ? "text-primary-foreground" : "text-foreground"
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${
                  feature.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;