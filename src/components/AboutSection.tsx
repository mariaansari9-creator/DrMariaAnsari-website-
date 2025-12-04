import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { GraduationCap, Heart, Shield, Star } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-section-heading text-foreground">
              Meet Dr. Maria Ansari
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Dr. Maria Ansari combines advanced clinical knowledge with a compassionate, patient-first approach. With years of training and hands-on expertise in both medical and cosmetic dermatology, she provides ethical, safe, and personalized care that restores skin health and confidence.
            </p>
            <div className="flex items-center gap-2 mb-8">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">Trusted by hundreds of patients</span>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/about">Learn More About Dr. Maria Ansari</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <Card className="shadow-card gradient-card">
              <CardContent className="p-6 text-center">
                <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-crimson font-semibold text-lg mb-2">MD Credentials</h3>
                <p className="text-sm text-muted-foreground">Board-certified dermatologist with advanced medical training</p>
              </CardContent>
            </Card>
            <Card className="shadow-card gradient-card">
              <CardContent className="p-6 text-center">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-crimson font-semibold text-lg mb-2">Compassionate Care</h3>
                <p className="text-sm text-muted-foreground">Patient-first approach with empathy and understanding</p>
              </CardContent>
            </Card>
            <Card className="shadow-card gradient-card">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-crimson font-semibold text-lg mb-2">Ethical Practice</h3>
                <p className="text-sm text-muted-foreground">Safe, evidence-based treatments with transparent care</p>
              </CardContent>
            </Card>
            <Card className="shadow-card gradient-card">
              <CardContent className="p-6 text-center">
                <Star className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-crimson font-semibold text-lg mb-2">Expert Results</h3>
                <p className="text-sm text-muted-foreground">Proven track record of successful treatments</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;