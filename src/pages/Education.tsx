import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Users, Shield, CheckCircle, Lightbulb, Heart } from "lucide-react";

const Education = () => {
  const articles = [
    {
      title: "10 Essential Skincare Tips for Healthy Skin",
      content: "1. Use sunscreen daily with SPF 30+ • 2. Cleanse gently twice daily • 3. Moisturize while skin is damp • 4. Don't skip the neck and hands • 5. Patch test new products • 6. Stay hydrated • 7. Get adequate sleep • 8. Eat antioxidant-rich foods • 9. Manage stress • 10. See a dermatologist annually",
      category: "Basics"
    },
    {
      title: "Understanding Acne: Myths vs Facts",
      content: "MYTH: Chocolate causes acne. FACT: No direct link exists. • MYTH: Scrubbing harder clears acne. FACT: This can worsen inflammation. • MYTH: Only teens get acne. FACT: Adult acne affects 25% of men and 50% of women. • MYTH: Acne is just cosmetic. FACT: It can cause permanent scarring and emotional distress.",
      category: "Conditions"
    },
    {
      title: "Chemical Peels: What to Expect",
      content: "Chemical peels remove damaged skin layers to reveal smoother, healthier skin. Light peels (glycolic, lactic acid) require no downtime. Medium peels (TCA) may cause peeling for 3-7 days. Always use sunscreen post-treatment. Results improve with multiple sessions. Consult a dermatologist for the right peel type.",
      category: "Treatments"
    },
    {
      title: "Sun Protection Beyond Sunscreen",
      content: "Seek shade during peak hours (10am-4pm) • Wear protective clothing with UPF rating • Use wide-brimmed hats (4+ inch brim) • Choose wraparound sunglasses with UV protection • Reapply sunscreen every 2 hours • Use lip balm with SPF • Remember: UV rays penetrate clouds and reflect off surfaces",
      category: "Prevention"
    },
    {
      title: "Retinoids: The Gold Standard for Anti-Aging",
      content: "Retinoids (vitamin A derivatives) are scientifically proven to reduce fine lines, improve skin texture, and boost collagen production. Start with low concentrations and gradually increase. Always use sunscreen as retinoids increase photosensitivity. Expect initial dryness and peeling. Results become visible after 12 weeks of consistent use.",
      category: "Treatments"
    },
    {
      title: "The Science of Melanin and Pigmentation",
      content: "Melanin protects skin from UV damage but can cause uneven pigmentation. Melanocytes produce melanin in response to sun exposure, hormones, and inflammation. Hyperpigmentation occurs when melanin production is excessive. Treatment involves inhibiting melanin production and accelerating cell turnover through ingredients like hydroquinone, kojic acid, and vitamin C.",
      category: "Conditions"
    },
    {
      title: "Proper Skincare Routine Order",
      content: "Morning: Cleanser → Vitamin C serum → Moisturizer → Sunscreen. Evening: Cleanser → Treatment (retinoid/acid) → Moisturizer. Apply thinnest to thickest consistency. Wait 20-30 minutes between active ingredients. Introduce new products gradually. Patch test everything. Consistency is more important than expensive products.",
      category: "Basics"
    },
    {
      title: "Hormonal Acne: Understanding the Connection",
      content: "Hormonal fluctuations during puberty, menstruation, pregnancy, and menopause can trigger acne. Androgens increase sebum production and pore size. Adult hormonal acne typically appears on the jawline and chin. Treatment may include topical retinoids, hormonal therapy, or oral contraceptives. Stress management and diet modifications can help.",
      category: "Conditions"
    },
    {
      title: "Microneedling: Collagen Induction Therapy",
      content: "Microneedling creates controlled micro-injuries to stimulate collagen production. Effective for acne scars, fine lines, and skin texture. Professional treatments use sterile needles 0.5-2.5mm deep. Avoid retinoids 1 week before treatment. Expect redness for 24-48 hours. Results improve over 3-6 months. Multiple sessions needed for optimal results.",
      category: "Treatments"
    },
    {
      title: "Eczema Management Strategies",
      content: "Eczema (atopic dermatitis) involves genetic and environmental factors. Maintain skin barrier with gentle, fragrance-free moisturizers. Identify and avoid triggers (allergens, stress, weather). Use lukewarm water and mild cleansers. Topical corticosteroids for flares. Consider wet wrap therapy. Antihistamines may help itching. Seek medical care for severe cases.",
      category: "Conditions"
    },
    {
      title: "The Role of Diet in Skin Health",
      content: "While diet doesn't directly cause acne, certain foods may worsen it. High-glycemic foods and dairy products have been linked to acne in some individuals. Antioxidant-rich foods (berries, leafy greens) support skin health. Omega-3 fatty acids reduce inflammation. Stay hydrated but don't expect water alone to fix skin issues. Focus on overall balanced nutrition.",
      category: "Prevention"
    },
    {
      title: "Laser Hair Removal: Science and Safety",
      content: "Laser hair removal targets melanin in hair follicles, heating and damaging them. Works best on dark, coarse hair against light skin. Multiple sessions needed as hair grows in cycles. Shave before treatment, avoid plucking. Temporary swelling and redness are normal. Sun protection essential. Not permanent but significantly reduces hair growth long-term.",
      category: "Treatments"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">Educational Resources</Badge>
          <h1 className="text-hero font-serif text-foreground mb-6">Knowledge for Healthier Skin</h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">{"⭐".repeat(5)}</div>
            <span className="text-muted-foreground">Evidence-Based Education</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore Dr. Maria Ansari's curated educational content designed to empower you with knowledge about skin health, treatments, and best practices.
          </p>
        </div>
      </section>

      {/* Educational Content */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
              <h2 className="text-section-heading font-serif text-foreground">Essential Skin Knowledge</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <Card key={index} className="gradient-card h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-line">{article.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section-heading font-serif text-foreground mb-6">Ready for Personalized Care?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            While education is important, personalized care from Dr. Maria Ansari ensures the best outcomes for your unique skin needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="shadow-cta">
              <Link to="/consultation">Book Your Consultation</Link>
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

export default Education;