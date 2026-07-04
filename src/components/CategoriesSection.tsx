import {
  Armchair,
  Laptop,
  Drill,
  Shirt,
  Camera,
  Gamepad2,
  Tent,
  Car,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const mainCategories = [
  { name: "Furniture", icon: Armchair, desc: "Sofas, beds, tables & more", count: "2,400+", color: "bg-teal-100 text-teal-600" },
  { name: "Electronics", icon: Laptop, desc: "Laptops, tablets, projectors", count: "3,100+", color: "bg-blue-100 text-blue-600" },
  { name: "Tools", icon: Drill, desc: "Power & hand tools", count: "1,800+", color: "bg-orange-100 text-orange-600" },
  { name: "Dresses", icon: Shirt, desc: "Wedding, formal & party wear", count: "1,500+", color: "bg-pink-100 text-pink-600" },
  { name: "Cameras", icon: Camera, desc: "DSLRs, lenses, gear", count: "900+", color: "bg-purple-100 text-purple-600" },
  { name: "Gaming PCs", icon: Gamepad2, desc: "High-end gaming rigs", count: "600+", color: "bg-green-100 text-green-600" },
  { name: "Event Gear", icon: Tent, desc: "Tents, generators, décor", count: "800+", color: "bg-amber-100 text-amber-600" },
  { name: "Vehicles", icon: Car, desc: "Cars, bikes & more", count: "400+", color: "bg-slate-100 text-slate-600" },
];

const CategoriesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="categories" className="bg-background">


      {/* ALL CATEGORIES SECTION (Icon Based) */}
      <div className="py-20 md:py-28 container mx-auto px-4 bg-secondary/5">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Explore Categories
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need, <span className="text-primary">One Click Away</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From elegant wedding dresses to powerful gaming rigs — discover thousands of items from trusted lenders near you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainCategories.map((cat, idx) => (
            <div
              key={cat.name}
              onClick={() => {
                let catName = cat.name;
                if (catName === "Dresses") catName = "Fashion";
                if (catName === "Event Gear") catName = "Events";
                navigate(`/categories?category=${encodeURIComponent(catName)}`);
              }}
              className="group bg-card hover:bg-card/50 border border-border rounded-xl p-6 transition-all hover:shadow-lg flex flex-col justify-between h-full cursor-pointer"
            >
              <div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${cat.color} group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-2">{cat.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{cat.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="font-semibold text-sm">{cat.count} items</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/categories')}
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all cursor-pointer bg-transparent border-none"
          >
            View All Categories
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;