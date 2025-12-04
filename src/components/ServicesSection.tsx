import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Microscope, Sparkles, Zap, Leaf } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Microscope,
      title: "Medical Dermatology",
      description: "Acne, pigmentation, eczema, psoriasis — evidence-based treatments tailored to your unique skin.",
      features: ["Acne Treatment", "Pigmentation Correction", "Eczema & Psoriasis Care", "Skin Cancer Screening"]
    },
    {
      icon: Sparkles,
      title: "Cosmetic Dermatology", 
      description: "Safe and ethical procedures including chemical peels, microneedling, and rejuvenation therapies.",
      features: ["Chemical Peels", "Microneedling", "Anti-aging Treatments", "Skin Rejuvenation"]
    },
    {
      icon: Zap,
      title: "Laser & Hair Treatments",
      description: "Advanced technology for painless laser hair reduction and hair restoration therapies.",
      features: ["Laser Hair Removal", "Hair Restoration", "Laser Skin Resurfacing", "Pigmentation Removal"]
    },
    {
      icon: Leaf,
      title: "Wellness & Skin Health",
      description: "IV therapies, lifestyle guidance, and holistic care designed to support skin from within.",
      features: ["IV Therapy", "Nutrition Counseling", "Lifestyle Guidance", "Holistic Skin Care"]
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-heading text-foreground mb-4">
            Comprehensive Dermatology Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From medical treatments to cosmetic enhancements, we offer a full spectrum of dermatological care tailored to your individual needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="shadow-card gradient-card border-0 h-full">
              <CardHeader className="text-center pb-4">
                <service.icon className="h-16 w-16 text-primary mx-auto mb-4" />
                <CardTitle className="font-crimson text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/services">Explore All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;