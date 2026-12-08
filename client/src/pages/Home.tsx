import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main className="relative z-10">
        {/* Opaque shell so the fixed footer can't show through upper sections */}
        <div className="relative bg-background">
          <Hero />
          <Services />
          <Testimonials />
        </div>
        <Contact />
      </main>
      <Footer reveal />
    </div>
  );
}
