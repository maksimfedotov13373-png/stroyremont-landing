import About from "@/components/About"
import Calculator from "@/components/Calculator"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import Portfolio from "@/components/Portfolio"
import Process from "@/components/Process"
import Services from "@/components/Services"
import Testimonials from "@/components/Testimonials"

export default function App() {
  return (
    <div className="min-h-screen bg-sand text-foreground antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Process />
        <Calculator />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}