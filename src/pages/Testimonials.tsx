import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Nitish K.",
      date: "Aug 2025",
      rating: 5,
      text: "I went for my skin concern and met Dr. Maria for the first time. She is the most amazing doctor I've met in my whole life. She understands concerns and gives the best to the skin. I even had a laser hair reduction test patch that day, completely free. 👍 Highly recommended."
    },
    {
      name: "Sakshi A.",
      date: "July 2025",
      rating: 5,
      text: "I have been taking face laser sessions for the past year. The service has been phenomenal. Today, I was treated by Dr. Maria — the session was totally painless. She was very careful with my sensitive skin and I would highly recommend her for dermatology-related concerns."
    },
    {
      name: "Faria A.",
      date: "Aug 2025",
      rating: 5,
      text: "I had an amazing experience. The treatment was very detailed and everyone was very friendly and helpful. I had my session with Dr. Maria — very comfortable experience with good results."
    },
    {
      name: "Charu G.",
      date: "July 2025",
      rating: 5,
      text: "I have been taking full body laser sessions. I was attended by Dr. Maria — the session was painless and their behaviour was the highlight. Overall, the experience has been good so far."
    },
    {
      name: "Meenakshi S.",
      date: "Aug 2025",
      rating: 5,
      text: "I took a treatment with Dr. Maria — the experience was great. She was really good and forthcoming."
    },
    {
      name: "Dipika G.",
      date: "July 2025",
      rating: 5,
      text: "I had a session with Dr. Mariya. Everyone's behaviour was very good and they were very caring. Very polite and respectful experience."
    },
    {
      name: "Charu V.",
      date: "July 2025",
      rating: 5,
      text: "Dr. Mariya gave me a very comfortable treatment for acne and pigmentation."
    },
    {
      name: "Swati P.",
      date: "July 2025",
      rating: 5,
      text: "Good experience… thanks to Dr. Maria."
    },
    {
      name: "Nishi G.",
      date: "Aug 2025",
      rating: 5,
      text: "Had my laser hair removal session today. It was very comfortable, well maintained, and hygienic. Thanks to Dr. Maria for professional services."
    },
    {
      name: "Priyanshi G.",
      date: "Aug 2025",
      rating: 5,
      text: "Very nice and calming facial done by Dr. Maria. Overall good experience."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">Patient Testimonials</Badge>
          <h1 className="text-hero font-serif text-foreground mb-6">What Our Patients Say</h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">{"⭐".repeat(5)}</div>
            <span className="text-muted-foreground">Trusted by Patients</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Read genuine reviews from patients who have experienced Dr. Maria Ansari's compassionate care and professional expertise.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="gradient-card h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Quote className="w-5 h-5 text-primary" />
                    <div className="flex">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{testimonial.text}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{testimonial.name}</span>
                    <span className="text-muted-foreground">{testimonial.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section-heading font-serif text-foreground mb-6">Ready to Experience Exceptional Care?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our satisfied patients and experience the difference that personalized, ethical dermatological care can make.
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

export default Testimonials;