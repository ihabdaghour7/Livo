import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40 z-10" />

      {/* Content */}
      <div className="container relative z-20 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo/Brand */}
          <div className="mb-8 inline-block">
            <div className="text-5xl font-900 text-[#7FFF00]">LIVO</div>
          </div>

          {/* Headline */}
          <h1 className="text-6xl md:text-7xl font-900 text-[#0D0D0D] mb-6 leading-tight">
            Your Water<br />
            <span className="text-[#7FFF00]">Your Flavor</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Transform any water bottle into a personalized, functional beverage in seconds. No mess. No additives you don't want. Pure innovation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-[#7FFF00] text-[#0D0D0D] hover:bg-[#6FEF00] font-700 text-lg h-14 px-8 rounded-xl"
            >
              Discover LIVO
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#7FFF00] text-[#0D0D0D] hover:bg-[#7FFF00]/10 font-700 text-lg h-14 px-8 rounded-xl"
            >
              Learn More
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="text-sm text-gray-500">
            <p>✓ UAE-Based Innovation | ✓ Eco-Friendly | ✓ Premium Quality</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-600">Scroll to explore</p>
          <div className="w-6 h-10 border-2 border-[#7FFF00] rounded-full flex justify-center">
            <div className="w-1 h-2 bg-[#7FFF00] rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
