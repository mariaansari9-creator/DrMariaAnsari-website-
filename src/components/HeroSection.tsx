import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-dermatology-professional.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional and elegant dermatology clinic interior with modern medical equipment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <h1 className="text-hero text-foreground mb-6 leading-tight">
            Expert Dermatology, Rooted in Science and Care
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 mb-8 font-light leading-relaxed">
            Comprehensive skin, hair, and aesthetic solutions delivered with empathy, ethics, and medical expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="shadow-cta">
              <Link to="/consultation">Book Your Online Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/about">Learn More About Dr. Maria Ansari</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 gradient-hero rounded-full opacity-20 blur-xl"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-accent rounded-full opacity-30 blur-lg"></div>
    </section>
  );
};

export default HeroSection;