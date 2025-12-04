import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <div className="font-crimson font-semibold text-2xl mb-4">
              Dr. Maria Ansari Dermatology
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              Expert dermatology care combining medical excellence with compassionate, personalized treatment for all your skin health needs.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-background/90">+91 7080804740</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-background/90">maria.ansari9@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-crimson font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-background/80 hover:text-background transition-colors">About Dr. Maria Ansari</Link></li>
              <li><Link to="/services" className="text-background/80 hover:text-background transition-colors">Services</Link></li>
              <li><Link to="/consultation" className="text-background/80 hover:text-background transition-colors">Book Consultation</Link></li>
              <li><Link to="/publications" className="text-background/80 hover:text-background transition-colors">Publications</Link></li>
              <li><Link to="/education" className="text-background/80 hover:text-background transition-colors">Educational Resources</Link></li>
              <li><Link to="/testimonials" className="text-background/80 hover:text-background transition-colors">Patient Reviews</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-crimson font-semibold text-lg mb-4">Skin Tips in Your Inbox</h3>
            <p className="text-background/80 mb-4 text-sm">
              Get expert skincare tips and updates from Dr. Maria Ansari delivered monthly.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
              />
              <Button size="sm" className="shrink-0">
                Subscribe
              </Button>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/80 hover:text-background transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © 2025 Dr. Maria Ansari Dermatology. All rights reserved. | Professional medical care with compassion and expertise.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;