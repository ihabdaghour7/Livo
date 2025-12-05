export default function ProductShowcase() {
  return (
    <section className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div>
            <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
              The Innovation
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              LIVO is a proprietary twist-cap technology that instantly transforms any standard water bottle into a personalized, functional beverage. No mess. No learning curve. Just pure innovation.
            </p>

            <div className="space-y-6">
              <div className="glass p-6 border border-[#D4AF37]/30 bg-[#D4AF37]/5">
                <h3 className="text-xl font-bold text-[#D4AF37] mb-2">Twist</h3>
                <p className="text-gray-300">Securely attach the LIVO cap to any water bottle neck</p>
              </div>
              <div className="glass p-6 border border-[#D4AF37]/30 bg-[#D4AF37]/5">
                <h3 className="text-xl font-bold text-[#D4AF37] mb-2">Press</h3>
                <p className="text-gray-300">Press to release the concentrated formula directly into your water</p>
              </div>
              <div className="glass p-6 border border-[#D4AF37]/30 bg-[#D4AF37]/5">
                <h3 className="text-xl font-bold text-[#D4AF37] mb-2">Hydrate</h3>
                <p className="text-gray-300">Enjoy your personalized, functional beverage instantly</p>
              </div>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative Circle Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 rounded-full blur-3xl" />

              {/* Product Image */}
              <img
                src="/images/product-showcase.png"
                alt="LIVO Twist-Cap Mechanism"
                className="relative w-full h-auto rounded-2xl shadow-2xl"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 glass p-4 rounded-xl border border-[#D4AF37]/50 bg-[#1A1A1A]/90">
                <p className="text-sm font-bold text-[#D4AF37]">Universal Fit</p>
                <p className="text-xs text-gray-300">Any Standard Bottle</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
