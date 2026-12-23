import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/components/sections/About";
import Catalog from "@/components/sections/Catalog";
import FinalCta from "@/components/sections/FinalCta";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import ServicesStrip from "@/components/sections/ServicesStrip";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Header />

      <main id="conteudo">
        <Hero />
        <ServicesStrip />
        <Services />
        <Catalog />
        <About />
        <WhyUs />
        <Testimonials />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
