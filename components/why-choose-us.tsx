import { Shield, IndianRupee, Heart, Users, MapPin, Clock } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "High Quality Products",
    description: "We source only premium quality steel utensils and branded appliances",
  },
  {
    icon: IndianRupee,
    title: "Reasonable Pricing",
    description: "Competitive prices without compromising on quality",
  },
  {
    icon: Heart,
    title: "Trusted Local Store",
    description: "Serving Thane families with trust and reliability for years",
  },
  {
    icon: Users,
    title: "Friendly Service",
    description: "Our team is always ready to help you find the right products",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Easy to reach location at Gokhale Road, Naupada",
  },
  {
    icon: Clock,
    title: "Extended Hours",
    description: "Open 10 AM to 9:30 PM all days for your convenience",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            The SAVLI Advantage
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Experience the difference of shopping at a trusted local store that puts customers first
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-6 hover:bg-primary-foreground/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
