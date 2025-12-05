import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Lifestyle() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#1A1A1A] to-[#0D0D0D]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="flex justify-center order-2 md:order-1">
            <div className="relative w-full max-w-md">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 rounded-3xl blur-3xl" />

              {/* Lifestyle Image */}
              <img
                src="/images/lifestyle-wellness.png"
                alt="LIVO Lifestyle - Active Wellness"
                className="relative w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
              For Your Active Lifestyle
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Whether you're at the gym, in the office, or on the go, LIVO fits seamlessly into your modern lifestyle. Stay hydrated. Stay personalized. Stay healthy.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0D0D0D] font-bold text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Portable & Convenient</h4>
                  <p className="text-gray-300">Lightweight capsules fit in any bag or pocket</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0D0D0D] font-bold text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Customizable Flavors</h4>
                  <p className="text-gray-300">Choose flavors, proteins, or vitamins that match your goals</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0D0D0D] font-bold text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Sustainable Choice</h4>
                  <p className="text-gray-300">Reduce plastic waste while enjoying premium hydration</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className="bg-[#D4AF37] text-[#0D0D0D] hover:bg-[#E8D5B7] font-bold text-lg h-14 px-8 rounded-xl"
            >
              Join the Movement
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
