import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [dates, setDates] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append("q", searchQuery);
    if (location) params.append("location", location);
    // Dates might need more complex handling but passing as string for now
    if (dates) params.append("dates", dates);

    navigate(`/categories?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/Homepage Video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/50 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-slide-up">
            <Button
              size="lg"
              className="rounded-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all"
              onClick={() => navigate('/categories')}
            >
              Start Renting <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="rounded-full text-lg h-14 px-8 border-2 border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white transition-all"
              onClick={() => navigate('/list-item')}
            >
              Become a Lender <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-16 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="bg-card/95 backdrop-blur-sm rounded-2xl shadow-glow p-3 md:p-4 border border-border">
              <div className="flex flex-col md:flex-row gap-3">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="What do you want to rent?"
                    className="pl-12 h-14 bg-secondary/50 border-0 text-base rounded-xl focus-visible:ring-primary"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>

                {/* Location */}
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="City or Area"
                    className="pl-12 h-14 bg-secondary/50 border-0 text-base rounded-xl focus-visible:ring-primary"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>

                {/* Dates */}
                <div className="flex-1 relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Rental Dates"
                    className="pl-12 h-14 bg-secondary/50 border-0 text-base rounded-xl focus-visible:ring-primary"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>

                {/* Search Button */}
                <Button
                  className="h-14 px-8 bg-primary hover:bg-primary/90 rounded-xl text-base font-semibold shadow-lg group"
                  onClick={handleSearch}
                >
                  <span>Search</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary">10,000+</div>
              <div className="text-white/80 text-sm mt-1">Active Listings</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary">50+</div>
              <div className="text-white/80 text-sm mt-1">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-bold text-accent">₨5M+</div>
              <div className="text-white/80 text-sm mt-1">Saved by Renters</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary">4.9★</div>
              <div className="text-white/80 text-sm mt-1">Avg. Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
          <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;