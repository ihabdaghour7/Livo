import { Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0D0D] text-white py-16 border-t border-[#D4AF37]/20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold text-[#D4AF37] mb-4" style={{ fontWeight: 900 }}>
              LIVO
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Reinventing hydration across the Middle East with innovative, sustainable, and personalized solutions.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#D4AF37]/20 py-8 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © {currentYear} LIVO. All rights reserved. | UAE-Based Innovation
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-[#D4AF37] transition"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#D4AF37] transition"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#D4AF37] transition"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
