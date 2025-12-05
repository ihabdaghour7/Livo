export default function ProductShowcase() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div>
            <h2 className="text-5xl md:text-6xl font-900 text-[#0D0D0D] mb-6">
              The Innovation
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              LIVO is a proprietary twist-cap technology that instantly transforms any standard water bottle into a personalized, functional beverage. No mess. No learning curve. Just pure innovation.
            </p>

            <div className="space-y-6">
              <div className="glass p-6">
                <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Twist</h3>
                <p className="text-gray-600">Securely attach the LIVO cap to any water bottle neck</p>
              </div>
              <div className="glass p-6">
                <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Press</h3>
                <p className="text-gray-600">Press to release the concentrated flavor or protein formula</p>
              </div>
              <div className="glass p-6">
                <h3 className="text-xl font-700 text-[#0D0D0D] mb-2">Hydrate</h3>
                <p className="text-gray-600">Enjoy your personalized, functional beverage instantly</p>
              </div>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative Circle Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#7FFF00]/10 to-[#D4AF37]/10 rounded-full blur-3xl" />

              {/* Product Image */}
              <img
                src="/images/product-showcase.png"
                alt="LIVO Twist-Cap Mechanism"
                className="relative w-full h-auto rounded-2xl shadow-2xl"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 glass p-4 rounded-xl">
                <p className="text-sm font-700 text-[#7FFF00]">Universal Fit</p>
                <p className="text-xs text-gray-600">Any Standard Bottle</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
