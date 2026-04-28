import Image from "next/image"
import { Phone, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 md:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Modern kitchen with steel appliances"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground/90">Naupada, Thane West</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            <span className="block">Your Trusted Store for</span>
            <span className="text-primary">Steel & Home Appliances</span>
            <span className="block">in Thane</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl">
            Quality products, affordable prices, and excellent customer service. 
            Serving Thane households with reliability and convenience since years.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <a href="tel:+917977435236">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
            </Button>
            
            <Button size="lg" className="bg-white text-foreground hover:bg-white/90" asChild>
              <a 
                href="https://maps.google.com/?q=Shop+No.+3+4+Hemendra+Society+Gokhale+Road+Naupada+Thane+West+400602" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Get Directions
              </a>
            </Button>

            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white" asChild>
              <a 
                href="https://wa.me/917977435236?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20products" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </a>
            </Button>
          </div>

          {/* Store Hours */}
          <div className="mt-10 inline-flex items-center gap-2 text-primary-foreground/70">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm">Open Today: 10:00 AM – 9:30 PM</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
