import Image from "next/image"
import Link from "next/link"
import { Phone, MapPin, Clock } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Contact" },
]

const categories = [
  "Steel Utensils",
  "Kitchen Appliances",
  "Pressure Cookers",
  "Storage Containers",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="SAVLI Steel & Appliances"
              width={150}
              height={55}
              className="h-12 w-auto mb-4 brightness-150"
            />
            <p className="text-primary-foreground/70 text-sm mb-4">
              Your trusted store for quality steel utensils, kitchen appliances, 
              and home essentials in Thane West.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Categories</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <span className="text-primary-foreground/70 text-sm">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  Shop No. 3 & 4, Hemendra Society,<br />
                  Gokhale Road, Naupada,<br />
                  Thane West - 400602
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a 
                  href="tel:+917977435236" 
                  className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  +91 79774 35236
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  10:00 AM – 9:30 PM (All Days)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} SAVLI Steel & Appliances. All rights reserved.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            Made with care for our customers in Thane
          </p>
        </div>
      </div>
    </footer>
  )
}
