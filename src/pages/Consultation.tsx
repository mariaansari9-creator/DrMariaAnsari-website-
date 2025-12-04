import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle,
  Video,
  Users,
  Heart,
  Shield
} from "lucide-react";

const Consultation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Online Consultation
          </Badge>
          <h1 className="text-hero font-serif text-foreground mb-6">
            Book Your Online Consultation
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">
              {"⭐".repeat(5)}
            </div>
            <span className="text-muted-foreground">Convenient & Professional</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Connect with Dr. Maria Ansari from the comfort of your home. Get expert dermatological 
            advice, personalized treatment plans, and professional guidance through secure online consultations.
          </p>
        </div>
      </section>

      {/* Consultation Options */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Consultation Options
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="gradient-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Video className="w-8 h-8 text-primary" />
                  <CardTitle className="text-2xl">Video Consultation</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Face-to-face consultation via secure video call for comprehensive assessment and discussion.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Real-time visual examination</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Detailed discussion of concerns</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Personalized treatment plan</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Prescription and follow-up guidance</span>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Clock className="w-4 h-4" />
                    <span>Duration: 30-45 minutes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Phone className="w-8 h-8 text-primary" />
                  <CardTitle className="text-2xl">Phone Consultation</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Audio consultation for follow-ups, general advice, and treatment plan discussions.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Follow-up consultations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Treatment progress review</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">General skin care advice</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Medication queries</span>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Clock className="w-4 h-4" />
                    <span>Duration: 15-30 minutes</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple steps to get the dermatological care you need
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <Card className="text-center gradient-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="font-semibold text-foreground mb-2">Book Appointment</h3>
                <p className="text-sm text-muted-foreground">
                  Schedule your consultation using our Lindy booking system
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="font-semibold text-foreground mb-2">Prepare Information</h3>
                <p className="text-sm text-muted-foreground">
                  Gather your medical history and photos of skin concerns
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="font-semibold text-foreground mb-2">Join Consultation</h3>
                <p className="text-sm text-muted-foreground">
                  Connect via video or phone at your scheduled time
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="font-semibold text-foreground mb-2">Receive Care Plan</h3>
                <p className="text-sm text-muted-foreground">
                  Get your personalized treatment plan and prescriptions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              What to Expect
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-primary" />
                  During Your Consultation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Comprehensive Assessment</p>
                    <p className="text-sm text-muted-foreground">Detailed review of your skin concerns and medical history</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Visual Examination</p>
                    <p className="text-sm text-muted-foreground">Careful examination of skin conditions via video</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Expert Diagnosis</p>
                    <p className="text-sm text-muted-foreground">Professional assessment and diagnosis</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Treatment Discussion</p>
                    <p className="text-sm text-muted-foreground">Explanation of treatment options and recommendations</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Heart className="w-6 h-6 text-primary" />
                  After Your Consultation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Written Treatment Plan</p>
                    <p className="text-sm text-muted-foreground">Detailed care plan sent to your email</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Prescription Guidance</p>
                    <p className="text-sm text-muted-foreground">Clear instructions for medications and treatments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Follow-up Planning</p>
                    <p className="text-sm text-muted-foreground">Schedule for progress monitoring</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Ongoing Support</p>
                    <p className="text-sm text-muted-foreground">Access to Dr. Ansari for questions and concerns</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preparation Tips */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              How to Prepare
            </h2>
          </div>

          <Card className="gradient-card">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Before Your Consultation</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Take clear photos of your skin concerns in good lighting</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">List current medications and skincare products</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Prepare questions about your skin concerns</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Ensure stable internet connection</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Technical Requirements</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Device with camera and microphone</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Updated web browser or mobile app</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Well-lit, private space</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Have your ID and insurance ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Calendar className="w-8 h-8 text-primary" />
            <h2 className="text-section-heading font-serif text-foreground">
              Book Your Consultation
            </h2>
          </div>
          
          <Card className="gradient-card">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground mb-6">
                Ready to start your journey to healthier skin? Book your online consultation with Dr. Maria Ansari today.
              </p>
              
              <div className="bg-background/50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-foreground">Secure & Confidential</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  All consultations are conducted through secure, HIPAA-compliant platforms to protect your privacy and medical information.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="shadow-cta"
                  onClick={() => window.open('https://lindy.ai/maria-ansari-dermatology', '_blank')}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book with Lindy
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Us
                  </Link>
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground mt-4">
                Our Lindy AI assistant will help you find the perfect appointment time that works with your schedule.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Consultation;