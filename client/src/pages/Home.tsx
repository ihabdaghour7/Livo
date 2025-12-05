import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Lifestyle from "@/components/Lifestyle";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Hero />
      <ProductShowcase />
      <Features />
      <HowItWorks />
      <Lifestyle />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
