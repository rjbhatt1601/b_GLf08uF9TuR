import { Phone, MapPin, Clock, MessageCircle, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Visit Our Store
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We&apos;re conveniently located in Naupada, Thane West. Drop by or give us a call!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Info */}
          <div className="bg-card rounded-xl p-6 md:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-foreground mb-6">Store Information</h3>
            
            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Address</h4>
                  <p className="text-muted-foreground">
                    Shop No. 3 & 4, Ground Floor,<br />
                    Hemendra Co-op. Society,<br />
                    Gokhale Road, Naupada,<br />
                    Thane West - 400602
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                  <a 
                    href="tel:+917977435236" 
                    className="text-primary hover:underline text-lg font-medium"
                  >
                    +91 79774 35236
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Store Hours</h4>
                  <p className="text-muted-foreground">
                    Open All Days<br />
                    <span className="text-foreground font-medium">10:00 AM – 9:30 PM</span>
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                <a href="tel:+917977435236">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
              
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white" asChild>
                <a 
                  href="https://wa.me/917977435236?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20products"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="bg-card rounded-xl overflow-hidden shadow-sm h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.1234567890!2d72.9650000!3d19.1960000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzQ1LjYiTiA3MsKwNTcnNTQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SAVLI Steel & Appliances Location"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
