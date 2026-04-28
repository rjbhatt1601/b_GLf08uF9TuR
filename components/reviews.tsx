import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Priya Sharma",
    location: "Naupada, Thane",
    rating: 5,
    text: "Great quality products and excellent service! I bought a complete steel dinner set and it&apos;s amazing. The staff was very helpful in choosing the right products.",
  },
  {
    name: "Rajesh Patel",
    location: "Kopri, Thane",
    rating: 5,
    text: "Best place in Thane for kitchen appliances and steel items. I&apos;ve been a regular customer for 5 years. Their prices are very reasonable.",
  },
  {
    name: "Sunita Deshmukh",
    location: "Wagle Estate",
    rating: 5,
    text: "Affordable prices with good variety. Got my mixer grinder from here and it&apos;s working perfectly. Highly recommend this store to everyone.",
  },
  {
    name: "Amit Kulkarni",
    location: "Ghodbunder Road",
    rating: 5,
    text: "Very trustworthy shop with genuine products. The owner is very knowledgeable and helps you find exactly what you need. Great after-sales service too!",
  },
  {
    name: "Meena Joshi",
    location: "Majiwada",
    rating: 5,
    text: "I furnished my entire kitchen from Savli. From pressure cookers to storage containers, everything is top quality. My go-to store for all home needs.",
  },
  {
    name: "Vikram Singh",
    location: "Naupada, Thane",
    rating: 5,
    text: "Excellent collection and fair pricing. The store has everything you need for your kitchen. Staff is courteous and delivery options are available.",
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it - hear from our happy customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              
              <p className="text-foreground/80 mb-6 leading-relaxed">
                {review.text}
              </p>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <div>
                <h4 className="font-semibold text-foreground">{review.name}</h4>
                <p className="text-sm text-muted-foreground">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
