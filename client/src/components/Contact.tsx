import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#1A1A1A] to-[#0D0D0D]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
            Get in Touch
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Contact us for partnerships, investment, or distribution opportunities.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className="glass p-8 text-center border border-[#D4AF37]/20 bg-[#1A1A1A]/50">
            <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Email</h3>
            <a
              href="mailto:business@mylivo.io"
              className="text-[#D4AF37] font-semibold hover:text-[#E8D5B7] transition"
            >
              business@mylivo.io
            </a>
          </div>

          {/* Phone */}
          <div className="glass p-8 text-center border border-[#D4AF37]/20 bg-[#1A1A1A]/50">
            <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
            <a
              href="tel:+971585041944"
              className="text-[#D4AF37] font-semibold hover:text-[#E8D5B7] transition"
            >
              +971 58 504 1944
            </a>
          </div>

          {/* Location */}
          <div className="glass p-8 text-center border border-[#D4AF37]/20 bg-[#1A1A1A]/50">
            <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Location</h3>
            <p className="text-gray-300">UAE – Innovation-led Hydration Brand</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-[#D4AF37] text-[#0D0D0D] hover:bg-[#E8D5B7] font-bold text-lg h-14 px-12 rounded-xl"
          >
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}
