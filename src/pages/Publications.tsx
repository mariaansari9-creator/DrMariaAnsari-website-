import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, GraduationCap } from "lucide-react";

const Publications = () => {
  const publications = [
    {
      title: "Gardner-Diamond syndrome: Psychogenic purpura with premenstrual flare",
      journal: "Indian Journal of Dermatology, Venereology and Leprology",
      link: "https://ijdvl.com/gardner-diamond-syndrome-psychogenic-purpura-with-premenstrual-flare/",
      category: "Dermatopathology"
    },
    {
      title: "Genital hygiene practices in women with and without symptoms of vulvo-vaginal dermatoses in a tertiary care centre in coastal Karnataka",
      journal: "International Journal of Medical and Clinical Research",
      link: "https://www.ijmacr.com/asset/images/uploads/17097172232437.pdf",
      category: "Women's Health"
    },
    {
      title: "Assessment of clinical, psychological and vitamin D levels on patients with stable vitiligo before and after narrowband - UVB Phototherapy",
      journal: "International Journal of Medical and Clinical Research",
      link: "https://www.ijmacr.com/asset/images/uploads/17097189102678.pdf",
      category: "Phototherapy"
    },
    {
      title: "A clinico-epidemiological study of cutaneous manifestation in chronic venous insufficiency among security personnel: A cross-sectional study",
      journal: "International Journal of Medical and Clinical Research",
      link: "https://www.ijmacr.com/asset/images/uploads/17097195133628.pdf",
      category: "Occupational Health"
    },
    {
      title: "A questionnaire based assessment of awareness and knowledge about sunscreens among medical interns in a tertiary care institute: A cross-sectional study",
      journal: "International Journal of Medical and Clinical Research",
      link: "https://www.ijmacr.com/asset/images/uploads/17119917436691.pdf",
      category: "Public Health"
    }
  ];

  const categories = ["All", "Dermatopathology", "Women's Health", "Phototherapy", "Occupational Health", "Public Health"];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4 gradient-hero">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <GraduationCap className="w-8 h-8 text-white" />
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              Research & Publications
            </Badge>
          </div>
          <h1 className="text-hero font-serif text-white mb-6">
            Scientific Contributions in Dermatology
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Advancing dermatological knowledge through evidence-based research and clinical studies across diverse areas of skin health and treatment.
          </p>
        </div>
      </section>

      {/* Research Impact */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Multiple</h3>
                <p className="text-muted-foreground">Published Research Papers</p>
              </CardContent>
            </Card>
            
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Multiple</h3>
                <p className="text-muted-foreground">Research Areas</p>
              </CardContent>
            </Card>
            
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <ExternalLink className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Peer-Reviewed</h3>
                <p className="text-muted-foreground">Journal Publications</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Published Books
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dr. Maria Ansari's comprehensive guides to skincare and wellness, available on Amazon.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="gradient-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col gap-4">
                  <Badge variant="outline" className="w-fit">
                    Skincare Guide
                  </Badge>
                  <CardTitle className="text-xl leading-tight">
                    Silent Topics with Loud Impact: Essential Conversations for Teen Skin Health
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">
                    A comprehensive guide addressing crucial skincare topics for teenagers, covering everything from acne management to building healthy skin habits.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-fit"
                    onClick={() => window.open('https://www.amazon.in/Silent-Topics-Loud-Impact-Essential-ebook/dp/B0CW1J5R6P', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on Amazon
                  </Button>
                </div>
              </CardHeader>
            </Card>

            <Card className="gradient-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col gap-4">
                  <Badge variant="outline" className="w-fit">
                    Lifestyle Guide
                  </Badge>
                  <CardTitle className="text-xl leading-tight">
                    The Glow Code: Cracking the Lifestyle for Skin Brilliance
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">
                    Discover the secrets to radiant skin through lifestyle modifications, nutrition, and holistic wellness approaches.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-fit"
                    onClick={() => window.open('https://www.amazon.in/Glow-Code-Cracking-Lifestyle-Brilliance-ebook/dp/B0CD7TB5X2', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on Amazon
                  </Button>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Publications List */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Published Research Papers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dr. Maria Ansari's contributions to dermatological literature, focusing on innovative treatments and clinical insights.
            </p>
          </div>

          <div className="space-y-6">
            {publications.map((publication, index) => (
              <Card key={index} className="gradient-card hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-3">
                        {publication.category}
                      </Badge>
                      <CardTitle className="text-lg leading-tight mb-2">
                        {publication.title}
                      </CardTitle>
                      <p className="text-muted-foreground text-sm">
                        {publication.journal}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="shrink-0"
                      onClick={() => window.open(publication.link, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Read Paper
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-6">
              Areas of Research Interest
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Psychodermatology</h3>
                <p className="text-sm text-muted-foreground">
                  Exploring the connection between psychological factors and skin conditions, including stress-related dermatoses.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Phototherapy</h3>
                <p className="text-sm text-muted-foreground">
                  Research on UV-based treatments for various skin conditions and their psychological impact on patients.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Women's Dermatology</h3>
                <p className="text-sm text-muted-foreground">
                  Specialized focus on skin conditions affecting women, including vulvo-vaginal dermatoses and hygiene practices.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Occupational Dermatology</h3>
                <p className="text-sm text-muted-foreground">
                  Study of work-related skin conditions and their prevention in various professional environments.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Photoprotection</h3>
                <p className="text-sm text-muted-foreground">
                  Education and awareness studies on sunscreen use and sun protection practices among healthcare professionals.
                </p>
              </CardContent>
            </Card>

            <Card className="gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Vascular Dermatology</h3>
                <p className="text-sm text-muted-foreground">
                  Clinical research on skin manifestations of vascular conditions and chronic venous insufficiency.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Publications;