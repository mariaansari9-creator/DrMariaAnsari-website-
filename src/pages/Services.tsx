import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Stethoscope, 
  Sparkles, 
  Zap, 
  Heart, 
  Shield, 
  Clock,
  CheckCircle,
  Users,
  Star
} from "lucide-react";

const Services = () => {
  const medicalServices = [
    {
      name: "Acne Treatment & Management",
      description: "Comprehensive acne treatment including topical therapies, oral medications, and advanced procedures for all types of acne.",
      features: ["Comedonal acne", "Inflammatory acne", "Cystic acne", "Acne scarring", "Blackheads & whiteheads", "Cystic acne management"]
    },
    {
      name: "Pigmentation Disorders",
      description: "Expert treatment of melasma, dark spots, sun damage, and other pigmentation concerns using evidence-based approaches.",
      features: ["Melasma treatment", "Post-inflammatory hyperpigmentation", "Sun spots", "Age spots", "Freckles", "Liver spots"]
    },
    {
      name: "Eczema & Dermatitis",
      description: "Personalized management of atopic dermatitis, contact dermatitis, and other inflammatory skin conditions.",
      features: ["Atopic dermatitis", "Contact dermatitis", "Seborrheic dermatitis", "Maintenance therapy", "Allergic reactions", "Chronic dermatitis"]
    },
    {
      name: "Psoriasis Care",
      description: "Comprehensive psoriasis management with topical treatments, systemic therapies, and lifestyle guidance.",
      features: ["Plaque psoriasis", "Scalp psoriasis", "Maintenance care", "Flare prevention", "Guttate psoriasis", "Pustular psoriasis"]
    },
    {
      name: "Fungal Infections",
      description: "Diagnosis and treatment of various fungal infections affecting skin, nails, and hair.",
      features: ["Ringworm", "Candidiasis", "Nail fungus", "Tinea infections", "Athlete's foot", "Jock itch"]
    },
    {
      name: "Hair Disorders",
      description: "Comprehensive evaluation and treatment of hair loss, alopecia, and scalp conditions.",
      features: ["Androgenetic alopecia", "Alopecia areata", "Scalp conditions", "Hair thinning", "Telogen effluvium", "Scalp psoriasis"]
    },
    {
      name: "Nail Disorders",
      description: "Expert diagnosis and treatment of nail diseases including infections, trauma, and dystrophies.",
      features: ["Nail infections", "Ingrown nails", "Nail dystrophy", "Nail trauma", "Nail psoriasis", "Paronychia"]
    },
    {
      name: "Skin Cancer Screening",
      description: "Thorough skin examinations for early detection and prevention of skin cancers.",
      features: ["Full body examination", "Mole mapping", "Dermoscopy", "Risk assessment", "Suspicious lesion evaluation", "Family history screening"]
    },
    {
      name: "Rosacea Management",
      description: "Personalized treatment plans for rosacea including topical therapies and lifestyle modifications.",
      features: ["Papulopustular rosacea", "Erythematotelangiectatic rosacea", "Trigger identification", "Maintenance care", "Ocular rosacea", "Phymatous rosacea"]
    },
    {
      name: "Vitiligo Treatment",
      description: "Comprehensive vitiligo management with medical therapies and patient education.",
      features: ["Topical treatments", "Phototherapy guidance", "Camouflage techniques", "Psychological support", "Repigmentation therapy", "Stable vitiligo management"]
    },
    {
      name: "Autoimmune Skin Conditions",
      description: "Specialized care for autoimmune conditions affecting the skin.",
      features: ["Lupus skin manifestations", "Scleroderma", "Dermatomyositis", "Pemphigus", "Bullous pemphigoid", "Lichen planus"]
    },
    {
      name: "Infectious Skin Diseases",
      description: "Diagnosis and treatment of bacterial, viral, and parasitic skin infections.",
      features: ["Impetigo", "Cellulitis", "Warts", "Herpes simplex", "Scabies", "Molluscum contagiosum"]
    },
    {
      name: "Chronic Urticaria",
      description: "Management of chronic hives and urticaria with comprehensive treatment approaches.",
      features: ["Acute urticaria", "Chronic spontaneous urticaria", "Physical urticaria", "Angioedema", "Trigger identification", "Long-term management"]
    },
    {
      name: "Seborrheic Conditions",
      description: "Treatment of seborrheic dermatitis, sebaceous hyperplasia, and related conditions.",
      features: ["Seborrheic dermatitis", "Dandruff treatment", "Sebaceous hyperplasia", "Sebaceous cysts", "Scalp conditions", "Facial seborrhea"]
    },
    {
      name: "Age-Related Skin Changes",
      description: "Medical management of aging skin concerns and age-related skin conditions.",
      features: ["Photoaging", "Solar elastosis", "Seborrheic keratoses", "Skin tags", "Cherry angiomas", "Age-related dryness"]
    }
  ];

  const cosmeticServices = [
    {
      name: "Chemical Peels",
      description: "Professional chemical peels to improve skin texture, tone, and appearance safely and effectively.",
      features: ["Glycolic acid peels", "Salicylic acid peels", "TCA peels", "Lactic acid peels", "Mandelic acid peels", "Jessner's peels"]
    },
    {
      name: "Microneedling",
      description: "Advanced microneedling treatments to stimulate collagen production and improve skin quality.",
      features: ["Collagen induction", "Acne scar treatment", "Fine line reduction", "Skin rejuvenation", "Pore refinement", "Texture improvement"]
    },
    {
      name: "Laser Hair Reduction",
      description: "Safe and effective laser hair removal for all skin types with advanced laser technology.",
      features: ["Full body treatment", "Facial hair removal", "Sensitive area treatment", "All skin types", "Permanent reduction", "Pain-free sessions"]
    },
    {
      name: "Anti-Aging Treatments",
      description: "Non-invasive anti-aging solutions to restore youthful appearance naturally.",
      features: ["Fine line treatment", "Skin tightening", "Texture improvement", "Natural results", "Collagen stimulation", "Wrinkle reduction"]
    },
    {
      name: "Acne Scar Treatment",
      description: "Comprehensive scar revision using multiple modalities for optimal results.",
      features: ["Rolling scars", "Boxcar scars", "Ice pick scars", "Combination therapy", "Microneedling for scars", "Laser scar treatment"]
    },
    {
      name: "Skin Rejuvenation",
      description: "Advanced treatments to restore skin health, radiance, and youthful appearance.",
      features: ["Photorejuvenation", "Skin resurfacing", "Collagen stimulation", "Glow enhancement", "Hydrating treatments", "Brightening therapy"]
    },
    {
      name: "Melasma Treatment",
      description: "Specialized melasma treatment protocols combining medical and cosmetic approaches.",
      features: ["Combination therapy", "Maintenance protocols", "Sun protection guidance", "Long-term management", "Topical treatments", "Professional peels"]
    },
    {
      name: "Stretch Mark Reduction",
      description: "Effective treatments for both new and old stretch marks using proven techniques.",
      features: ["Fresh stretch marks", "Mature stretch marks", "Combination therapy", "Prevention guidance", "Microneedling treatment", "Laser therapy"]
    },
    {
      name: "Dark Circle Treatment",
      description: "Comprehensive approach to treating under-eye dark circles and puffiness.",
      features: ["Pigmentation treatment", "Vascular dark circles", "Hollowing correction", "Eye area rejuvenation", "Preventive care", "Maintenance protocols"]
    },
    {
      name: "Open Pore Treatment",
      description: "Advanced treatments to minimize enlarged pores and improve skin texture.",
      features: ["Pore refinement", "Blackhead removal", "Sebum control", "Texture improvement", "Tightening treatments", "Long-term maintenance"]
    },
    {
      name: "Facial Rejuvenation",
      description: "Comprehensive facial treatments for overall skin health and appearance enhancement.",
      features: ["Deep cleansing facials", "Hydrating treatments", "Anti-aging facials", "Brightening facials", "Sensitive skin facials", "Custom protocols"]
    },
    {
      name: "Skin Brightening",
      description: "Safe and effective treatments to achieve brighter, more radiant complexion.",
      features: ["Pigmentation reduction", "Even skin tone", "Radiance enhancement", "Dark spot removal", "Overall brightening", "Maintenance care"]
    },
    {
      name: "Tattoo Removal",
      description: "Professional laser tattoo removal with advanced technology for all tattoo types.",
      features: ["All ink colors", "Various tattoo sizes", "Minimal scarring", "Progressive removal", "Skin type suitable", "Complete clearance"]
    },
    {
      name: "Keloid Treatment",
      description: "Specialized treatment for keloids and hypertrophic scars.",
      features: ["Keloid reduction", "Scar flattening", "Texture improvement", "Recurrence prevention", "Combination therapy", "Post-treatment care"]
    },
    {
      name: "Mole Removal",
      description: "Safe cosmetic removal of benign moles and skin lesions.",
      features: ["Cosmetic mole removal", "Laser removal", "Minimal scarring", "Same-day procedure", "Pathology evaluation", "Post-care guidance"]
    }
  ];

  const specialtyServices = [
    {
      name: "Hair Restoration Therapy",
      description: "Advanced hair restoration treatments including PRP therapy and medical management.",
      features: ["PRP therapy", "Medical management", "Scalp health", "Growth stimulation", "Mesotherapy", "Hair transplant consultation"]
    },
    {
      name: "IV Wellness Therapy",
      description: "Customized IV therapies to support skin health and overall wellness from within.",
      features: ["Vitamin infusions", "Antioxidant therapy", "Hydration therapy", "Skin health support", "Glutathione IV", "Custom formulations"]
    },
    {
      name: "Holistic Skin Care",
      description: "Comprehensive approach combining medical treatments with lifestyle and nutritional guidance.",
      features: ["Lifestyle counseling", "Nutritional guidance", "Stress management", "Preventive care", "Supplement recommendations", "Mind-body wellness"]
    },
    {
      name: "Teenage Acne Programs",
      description: "Specialized acne treatment programs designed specifically for teenage skin needs.",
      features: ["Age-appropriate treatments", "Education programs", "Parent guidance", "Long-term management", "Hormonal considerations", "Lifestyle modifications"]
    },
    {
      name: "Bridal Skin Packages",
      description: "Comprehensive pre-wedding skin preparation programs for brides and grooms.",
      features: ["Pre-wedding timeline", "Customized treatments", "Glowing skin preparation", "Stress management", "Emergency treatments", "Post-wedding maintenance"]
    },
    {
      name: "Executive Health Packages",
      description: "Tailored skin health programs for busy professionals with time-efficient treatments.",
      features: ["Quick treatments", "Lunch-hour procedures", "Stress-related skin care", "Professional appearance", "Preventive care", "Flexible scheduling"]
    },
    {
      name: "Skin Cancer Prevention",
      description: "Comprehensive programs focused on skin cancer awareness and prevention.",
      features: ["Risk assessment", "Regular monitoring", "Sun protection education", "Early detection", "Family screening", "Prevention protocols"]
    },
    {
      name: "Occupational Dermatology",
      description: "Specialized care for work-related skin conditions and occupational skin health.",
      features: ["Contact dermatitis", "Chemical exposure", "Workplace allergies", "Hand dermatitis", "Sun exposure management", "Protective measures"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Comprehensive Dermatological Care
          </Badge>
          <h1 className="text-hero font-serif text-foreground mb-6">
            Our Services
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">
              {"⭐".repeat(5)}
            </div>
            <span className="text-muted-foreground">Expert Care, Proven Results</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Dr. Maria Ansari offers comprehensive dermatological services combining medical expertise 
            with aesthetic excellence, delivering safe, ethical, and effective treatments tailored to your unique needs.
          </p>
        </div>
      </section>

      {/* Medical Dermatology */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Stethoscope className="w-8 h-8 text-primary" />
              <h2 className="text-section-heading font-serif text-foreground">
                Medical Dermatology
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Evidence-based medical treatments for skin, hair, and nail conditions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {medicalServices.map((service, index) => (
              <Card key={index} className="gradient-card h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cosmetic Dermatology */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-primary" />
              <h2 className="text-section-heading font-serif text-foreground">
                Cosmetic Dermatology
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Safe, ethical aesthetic treatments for natural enhancement and rejuvenation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cosmeticServices.map((service, index) => (
              <Card key={index} className="gradient-card h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-primary" />
              <h2 className="text-section-heading font-serif text-foreground">
                Specialty & Wellness Services
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Holistic approaches to skin health and wellness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialtyServices.map((service, index) => (
              <Card key={index} className="gradient-card h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Don't Offer */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="text-section-heading font-serif text-foreground">
                Our Ethical Approach
              </h2>
            </div>
          </div>
          
          <Card className="gradient-card">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground mb-6 text-center">
                At Dr. Maria Ansari's practice, we focus on safe, evidence-based treatments that 
                enhance your natural beauty while prioritizing your health and safety.
              </p>
              <div className="bg-background/50 rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4 text-center">
                  We do not offer the following procedures:
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge variant="outline" className="text-muted-foreground">
                    Botox Injections
                  </Badge>
                  <Badge variant="outline" className="text-muted-foreground">
                    Dermal Fillers
                  </Badge>
                  <Badge variant="outline" className="text-muted-foreground">
                    Thread Lifts
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-center">
                  This allows us to focus on our areas of expertise and maintain the highest standards of care.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-section-heading font-serif text-foreground mb-4">
              Why Choose Dr. Maria Ansari?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Patient-Centered Care
                </h3>
                <p className="text-muted-foreground">
                  Every treatment plan is personalized to your unique skin concerns and goals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Ethical Practice
                </h3>
                <p className="text-muted-foreground">
                  Honest recommendations focused on your health and natural beauty.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gradient-card">
              <CardContent className="p-8">
                <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Proven Results
                </h3>
                <p className="text-muted-foreground">
                  Evidence-based treatments with consistently excellent outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section-heading font-serif text-foreground mb-6">
            Ready to Start Your Skin Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book your consultation to discuss your skin concerns and create a personalized treatment plan.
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

export default Services;