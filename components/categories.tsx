import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  {
    title: "Steel Utensils",
    description: "Premium stainless steel plates, cookware, and storage solutions",
    image: "/images/steel-utensils.jpg",
    items: ["Plates & Bowls", "Cookware Sets", "Storage Containers", "Serving Ware"],
  },
  {
    title: "Kitchen Appliances",
    description: "Modern appliances for your everyday cooking needs",
    image: "/images/kitchen-appliances.jpg",
    items: ["Mixer Grinders", "Gas Stoves", "Pressure Cookers", "Small Appliances"],
  },
  {
    title: "Home Essentials",
    description: "Essential household items for daily convenience",
    image: "/images/home-essentials.jpg",
    items: ["Storage Solutions", "Cleaning Tools", "Utility Items", "Organization"],
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Product Categories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our wide range of quality steel utensils, kitchen appliances, and home essentials
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-primary-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="p-6">
                <p className="text-muted-foreground mb-4">{category.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="outline" 
                  className="w-full group/btn border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  asChild
                >
                  <a 
                    href="https://wa.me/917977435236?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20products" 
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
