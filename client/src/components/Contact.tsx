import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#F8F7F4] to-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-900 text-[#0D0D0D] mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Contact us for partnerships, investment, or distribution opportunities.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className="glass p-8 text-center">
            <div className="w-12 h-12 bg-[#7FFF00] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Email</h3>
            <a
              href="mailto:business@mylivo.io"
              className="text-[#7FFF00] font-600 hover:underline"
            >
              business@mylivo.io
            </a>
          </div>

          {/* Phone */}
          <div className="glass p-8 text-center">
            <div className="w-12 h-12 bg-[#7FFF00] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Phone</h3>
            <a
              href="tel:+971585041944"
              className="text-[#7FFF00] font-600 hover:underline"
            >
              +971 58 504 1944
            </a>
          </div>

          {/* Location */}
          <div className="glass p-8 text-center">
            <div className="w-12 h-12 bg-[#7FFF00] rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Location</h3>
            <p className="text-gray-600">UAE – Innovation-led Hydration Brand</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-[#7FFF00] text-[#0D0D0D] hover:bg-[#6FEF00] font-700 text-lg h-14 px-12 rounded-xl"
          >
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}
