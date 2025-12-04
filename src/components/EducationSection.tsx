import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, Video, FileText, MessageCircle } from "lucide-react";

const EducationSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-section-heading text-foreground mb-4">
            Educational Hub
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Knowledge builds confidence. Explore articles, videos, and myth-busting guides created by Dr. Maria Ansari to help you make informed decisions about your skin and hair.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <Card className="shadow-card gradient-card border-0 text-center">
            <CardHeader>
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="font-crimson text-lg">Expert Articles</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                In-depth articles on skin conditions, treatments, and care routines
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card gradient-card border-0 text-center">
            <CardHeader>
              <Video className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="font-crimson text-lg">Video Guides</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Step-by-step video tutorials and treatment explanations
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card gradient-card border-0 text-center">
            <CardHeader>
              <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="font-crimson text-lg">Myth Busters</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Evidence-based content debunking common skincare myths
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card gradient-card border-0 text-center">
            <CardHeader>
              <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="font-crimson text-lg">Q&A Library</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Frequently asked questions answered by Dr. Maria
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link to="/education">Visit Educational Hub</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;