import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      rating: 5,
      text: "I went for my skin concern and met Dr. Maria for the first time. She is the most amazing doctor I've met in my whole life. She understands concerns and gives the best to the skin. I even had a laser hair reduction test patch that day, completely free. 👍 Highly recommended.",
      author: "Nitish K.",
      date: "Aug 2025"
    },
    {
      rating: 5,
      text: "I have been taking face laser sessions for the past year. The service has been phenomenal. Today, I was treated by Dr. Maria — the session was totally painless. She was very careful with my sensitive skin and I would highly recommend her for dermatology-related concerns.",
      author: "Sakshi A.",
      date: "July 2025"
    },
    {
      rating: 5,
      text: "I had an amazing experience. The treatment was very detailed and everyone was very friendly and helpful. I had my session with Dr. Maria — very comfortable experience with good results.",
      author: "Faria A.",
      date: "Aug 2025"
    },
    {
      rating: 5,
      text: "I have been taking full body laser sessions. I was attended by Dr. Maria — the session was painless and their behaviour was the highlight. Overall, the experience has been good so far.",
      author: "Charu G.",
      date: "July 2025"
    },
    {
      rating: 5,  
      text: "I took a treatment with Dr. Maria — the experience was great. She was really good and forthcoming.",
      author: "Meenakshi S.",
      date: "Aug 2025"
    },
    {
      rating: 5,
      text: "Very nice and calming facial done by Dr. Maria. Overall good experience.",
      author: "Priyanshi G.",
      date: "Aug 2025"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-8 w-8 text-yellow-500 fill-current" />
            ))}
          </div>
          <h2 className="text-section-heading text-foreground mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real experiences from real patients who trusted their skin care to Dr. Maria Ansari.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <Card className="shadow-testimonial gradient-card border-0">
            <CardContent className="p-8 md:p-12">
              <div className="flex justify-center items-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6 text-center">
                "{testimonials[currentIndex].text}"
              </blockquote>
              <div className="text-center">
                <cite className="text-primary font-semibold">
                  {testimonials[currentIndex].author}
                </cite>
                <span className="text-muted-foreground ml-2">
                  {testimonials[currentIndex].date}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-2 rounded-full bg-background shadow-card hover:shadow-lg transition-all duration-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6 text-primary" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-2 rounded-full bg-background shadow-card hover:shadow-lg transition-all duration-200"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6 text-primary" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex ? "bg-primary" : "bg-muted"
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/testimonials">Read All Testimonials</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;