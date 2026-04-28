"use client"

import Image from "next/image"
import { useState } from "react"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const productCategories = [
  { id: "all", label: "All Products" },
  { id: "utensils", label: "Steel Utensils" },
  { id: "appliances", label: "Kitchen Appliances" },
  { id: "essentials", label: "Home Essentials" },
]

const products = [
  {
    id: 1,
    name: "Stainless Steel Cookware Set",
    category: "utensils",
    image: "/images/steel-utensils.jpg",
    description: "Premium quality cooking pots and pans",
  },
  {
    id: 2,
    name: "Mixer Grinder 750W",
    category: "appliances",
    image: "/images/kitchen-appliances.jpg",
    description: "Powerful motor with multiple jars",
  },
  {
    id: 3,
    name: "Steel Storage Containers",
    category: "essentials",
    image: "/images/home-essentials.jpg",
    description: "Airtight containers for kitchen storage",
  },
  {
    id: 4,
    name: "Dinner Set - 24 Pieces",
    category: "utensils",
    image: "/images/steel-utensils.jpg",
    description: "Complete steel dinner set for family",
  },
  {
    id: 5,
    name: "Gas Stove - 3 Burner",
    category: "appliances",
    image: "/images/kitchen-appliances.jpg",
    description: "High efficiency brass burners",
  },
  {
    id: 6,
    name: "Pressure Cooker 5L",
    category: "essentials",
    image: "/images/home-essentials.jpg",
    description: "ISI certified safe pressure cooker",
  },
]

export function Products() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Quality Products for Your Home
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse our collection of premium steel utensils, kitchen appliances, and home essentials
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {productCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                <Button 
                  size="sm" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  asChild
                >
                  <a 
                    href={`https://wa.me/917977435236?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Enquire Now
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-4">
            Looking for something specific? Contact us for our complete catalog.
          </p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
            <a href="tel:+917977435236">
              View Complete Catalog
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
