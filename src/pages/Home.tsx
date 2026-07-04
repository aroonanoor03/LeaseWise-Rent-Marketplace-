import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import TrustSection from "@/components/TrustSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import TrendingProducts from "@/components/TrendingProducts";
import FeaturedItemsSection from "@/components/FeaturedItemsSection";

const Home = () => {
    return (
        <>
            <HeroSection />
            <TrendingProducts />
            <FeaturedItemsSection />
            <CategoriesSection />
            <HowItWorksSection />
            <TrustSection />
            <TestimonialsSection />
            <CTASection />
        </>
    );
};

export default Home;
