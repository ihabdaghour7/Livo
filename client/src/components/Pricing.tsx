import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter Pack",
    price: "$12",
    description: "Perfect for trying LIVO",
    features: ["1 Water Bottle", "10 Capsules", "Mixed Flavors", "Free Shipping"],
    popular: false,
  },
  {
    name: "Monthly Pack",
    price: "$10",
    description: "30 capsules for consistent use",
    features: ["30 Capsules", "Choose Your Flavors", "Monthly Delivery", "15% Savings"],
    popular: true,
  },
  {
    name: "Family Pack",
    price: "$36",
    description: "For the whole family",
    features: ["4 × 10-Pack (40 Caps)", "Variety of Flavors", "Priority Support", "20% Savings"],
    popular: false,
  },
  {
    name: "Pro Pack",
    price: "$48",
    description: "Best value for enthusiasts",
    features: ["60 Capsules", "All Flavor Options", "Exclusive Access", "25% Savings"],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Choose the plan that fits your lifestyle. All plans include free shipping within the UAE.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all duration-300 ${
                plan.popular
                  ? "glass p-8 ring-2 ring-[#D4AF37] shadow-2xl scale-105 border border-[#D4AF37] bg-[#1A1A1A]/80"
                  : "glass p-8 hover:shadow-xl border border-[#D4AF37]/20 bg-[#1A1A1A]/50"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#D4AF37] text-[#0D0D0D] px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-bold text-[#D4AF37]" style={{ fontWeight: 900 }}>
                  {plan.price}
                </span>
                <span className="text-gray-400 ml-2">per pack</span>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full font-bold h-12 rounded-lg ${
                  plan.popular
                    ? "bg-[#D4AF37] text-[#0D0D0D] hover:bg-[#E8D5B7]"
                    : "border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
                }`}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
