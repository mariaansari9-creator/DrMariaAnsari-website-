import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mail, MapPin, Calendar, Clock, Phone, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">Contact Us</Badge>
          <h1 className="text-hero font-serif text-foreground mb-6">Get in Touch with Dr. Maria Ansari</h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">{"⭐".repeat(5)}</div>
            <span className="text-muted-foreground">Professional & Accessible Care</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start your journey to healthier skin? Contact Dr. Maria Ansari for personalized dermatological care and expert guidance.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-primary" />
                  Direct Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="font-medium text-foreground mb-2">Dr. Maria Ansari, MD Dermatology</p>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Phone className="w-4 h-4" />
                    <a href="tel:+917080804740" className="hover:text-primary transition-colors">
                      +91 7080804740
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <a href="mailto:maria.ansari9@gmail.com" className="hover:text-primary transition-colors">
                      maria.ansari9@gmail.com
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Email Dr. Ansari directly for inquiries, appointment requests, or general questions about dermatological care.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  Lindy AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="font-medium text-foreground mb-2">24/7 Booking Assistant</p>
                  <p className="text-muted-foreground">Available for scheduling and basic inquiries</p>
                </div>
                <Button 
                  className="w-full"
                  onClick={() => window.open('https://lindy.ai/maria-ansari-dermatology', '_blank')}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Chat with Lindy
                </Button>
                <p className="text-sm text-muted-foreground">
                  Our AI assistant can help you schedule appointments, answer basic questions, and guide you through the consultation process.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Practice Information */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">Practice Information</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">Location</h3>
                <p className="text-muted-foreground">Based in Noida<br />Serving patients across the region</p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">Consultation Types</h3>
                <p className="text-muted-foreground">Online Video Consultations<br />Phone Consultations<br />Flexible Scheduling</p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">Response Time</h3>
                <p className="text-muted-foreground">Email responses within 24 hours<br />Urgent matters prioritized</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section-heading font-serif text-foreground mb-6">Ready to Begin Your Skin Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact Dr. Maria Ansari today to start your personalized dermatological care journey with a trusted expert.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="shadow-cta">
              <Link to="/consultation">Book Online Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:maria.ansari9@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;