import { Droplet, Leaf, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Droplet,
    title: "Instant Flavor",
    description: "Transform plain water into a personalized beverage in seconds with zero mess",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Significantly reduce plastic waste compared to pre-mixed bottled beverages",
  },
  {
    icon: Zap,
    title: "Functional",
    description: "Choose from flavor, protein, vitamins, or electrolytes for your lifestyle",
  },
  {
    icon: Shield,
    title: "Premium Quality",
    description: "No artificial additives, no sugar overload, just clean hydration",
  },
];

export default function Features() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#0D0D0D] to-[#1A1A1A]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
            Why Choose LIVO
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A revolutionary approach to personalized hydration that combines simplicity, wellness, and sustainability
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="glass p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#D4AF37]/20 bg-[#1A1A1A]/50"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#0D0D0D]" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#D4AF37] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
