import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Wide range of premium steel utensils",
  "Modern kitchen appliances from top brands",
  "Affordable prices with genuine products",
  "Excellent customer service & after-sales support",
  "Centrally located in Naupada, Thane West",
  "Trusted by thousands of local families",
]

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 md:h-64 rounded-xl overflow-hidden">
                  <Image
                    src="/images/steel-utensils.jpg"
                    alt="Steel utensils display"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-32 md:h-40 rounded-xl overflow-hidden">
                  <Image
                    src="/images/home-essentials.jpg"
                    alt="Home essentials"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="pt-8">
                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
                  <Image
                    src="/images/kitchen-appliances.jpg"
                    alt="Kitchen appliances"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-4 -right-4 md:bottom-8 md:right-8 bg-primary text-primary-foreground px-6 py-4 rounded-xl shadow-lg">
              <div className="text-center">
                <span className="block text-3xl md:text-4xl font-bold">10+</span>
                <span className="text-sm opacity-90">Years of Trust</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Your Neighborhood Store for Quality Home Products
            </h2>
            
            <p className="text-muted-foreground text-lg mb-6">
              SAVLI STEEL & APPLIANCES is a well-known and trusted retail store located in the heart 
              of Naupada, Thane West. We have been serving local households with premium quality 
              steel utensils, modern kitchen appliances, and essential home products.
            </p>

            <p className="text-muted-foreground mb-8">
              Our commitment to quality products, competitive pricing, and exceptional customer 
              service has made us the preferred choice for families across Thane. Visit our store 
              and experience the SAVLI difference.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
