import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ali Kahn",
    role: "Verified Renter",
    content: "LeaseWise saved me a fortune on my wedding shoot. I rented a high-end Sony camera for a fraction of the cost.",
    image: "https://i.pravatar.cc/150?u=ali",
    initials: "AK"
  },
  {
    name: "Sara Ahmed",
    role: "Lender",
    content: "I've made over 50k rupees renting out my spare camping gear. The dispute resolution team is super helpful!",
    image: "https://i.pravatar.cc/150?u=sara",
    initials: "SA"
  },
  {
    name: "Bilal H.",
    role: "Verified Renter",
    content: "Rented a projector for the cricket match. Process was smooth, and the deposit was returned instantly.",
    image: "https://i.pravatar.cc/150?u=bilal",
    initials: "BH"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold mb-4">Trusted by Thousands</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See what our community has to say about their renting and lending experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Quote size={100} />
              </div>
              <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center text-center">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>

                <p className="text-foreground/80 mb-8 italic text-lg leading-relaxed relative z-10">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                    <AvatarImage src={testimonial.image} />
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-xs text-primary font-medium uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;