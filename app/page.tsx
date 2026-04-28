import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { About } from "@/components/about"
import { Products } from "@/components/products"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Reviews } from "@/components/reviews"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FloatingButtons } from "@/components/floating-buttons"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <About />
      <Products />
      <WhyChooseUs />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
