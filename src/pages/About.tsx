import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  Award, 
  Heart, 
  Users, 
  BookOpen, 
  MapPin,
  Clock,
  CheckCircle 
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Meet Your Dermatologist
            </Badge>
            <h1 className="text-hero font-serif text-foreground mb-6">
              Dr. Maria Ansari
            </h1>
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="flex text-primary">
                {"⭐".repeat(5)}
              </div>
              <span className="text-muted-foreground">MD Dermatology</span>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Dr. Maria Ansari, MD Dermatology, is a specialist in both medical and cosmetic dermatology, 
              known for her calm, ethical, and patient-first approach. She combines advanced medical training 
              with a refined aesthetic eye, offering care that is rooted in science and guided by compassion.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Background */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-section-heading font-serif text-foreground mb-6">
                Professional Background
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <GraduationCap className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Medical Education</h3>
                    <p className="text-muted-foreground mb-3">
                      <strong>MBBS</strong> - Era's Lucknow Medical College, Lucknow
                    </p>
                    <p className="text-muted-foreground">
                      <strong>MD Dermatology</strong> - AJ Institute of Medical Sciences, Mangalore. 
                      Her academic foundation and clinical training provide her with a strong command 
                      of dermatological science, ensuring evidence-based and individualized treatment.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Current Practice</h3>
                    <p className="text-muted-foreground">
                      Currently practicing in Noida, Dr. Maria brings her skills and experience 
                      from working in leading dermatology and aesthetic centers, where she has 
                      managed a wide spectrum of skin, hair, and aesthetic concerns. She offers 
                      both in-clinic and online consultations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Clinical Experience</h3>
                    <p className="text-muted-foreground">
                      This exposure allows her to offer a balanced approach — equally adept at 
                      addressing chronic skin conditions and delivering subtle, natural enhancements 
                      in cosmetic dermatology. Patients consistently describe her care as professional, 
                      ethical, and transformative.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="gradient-card">
                <CardContent className="p-8 text-center">
                  <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    MD Dermatology
                  </h3>
                  <p className="text-muted-foreground">
                    Board-certified dermatologist with specialized training in medical 
                    and cosmetic dermatology
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card">
                <CardContent className="p-8 text-center">
                  <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Patient-Centered Care
                  </h3>
                  <p className="text-muted-foreground">
                    Committed to understanding each patient's unique concerns and 
                    providing personalized treatment plans
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Philosophy & Approach
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Dr. Ansari believes that effective dermatological care goes beyond treating symptoms—
              it involves understanding the whole person and their unique skin journey. Beyond her clinical work, 
              Dr. Maria is dedicated to patient education, actively developing content to empower individuals 
              to make informed decisions about their skin and hair.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Evidence-Based Treatment
                </h3>
                <p className="text-muted-foreground">
                  Every treatment recommendation is backed by the latest scientific research 
                  and proven clinical outcomes.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Personalized Care
                </h3>
                <p className="text-muted-foreground">
                  Understanding that every patient is unique, with individual skin types, 
                  concerns, and lifestyle factors.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Ethical Practice
                </h3>
                <p className="text-muted-foreground">
                  Committed to honest communication, realistic expectations, and 
                  treatments that truly benefit each patient.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Areas of Specialization
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="gradient-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Medical Dermatology
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Acne treatment and scar management
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Pigmentation disorders and melasma
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Eczema, psoriasis, and inflammatory conditions
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Skin cancer screening and prevention
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Hair and nail disorders
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Cosmetic Dermatology
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Chemical peels and microneedling
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Laser hair reduction and hair restoration
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Safe aesthetic treatments and skin rejuvenation
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    Holistic wellness and skin health guidance
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section-heading font-serif text-foreground mb-6">
            Ready to Start Your Skin Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience compassionate, expert dermatological care tailored to your unique needs. 
            Schedule your consultation with Dr. Maria Ansari today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="shadow-cta">
              <Link to="/consultation">Book Your Online Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;