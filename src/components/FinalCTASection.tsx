import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FinalCTASection = () => {
  return (
    <section className="py-24 gradient-hero text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-crimson font-semibold text-white mb-6 leading-tight">
          Your skin deserves expert, ethical, and compassionate care.
        </h2>
        <p className="text-xl text-white/90 mb-8 leading-relaxed">
          Take the first step towards healthier, more confident skin with personalized care from Dr. Maria Ansari.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="secondary" className="shadow-cta">
            <Link to="/consultation">Book Your Consultation Today</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;