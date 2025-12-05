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
    <section className="py-24 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-900 text-[#0D0D0D] mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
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
                  ? "glass p-8 ring-2 ring-[#7FFF00] shadow-2xl scale-105"
                  : "glass p-8 hover:shadow-xl"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#7FFF00] text-[#0D0D0D] px-4 py-1 rounded-full text-sm font-700">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-700 text-[#0D0D0D] mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-900 text-[#7FFF00]">{plan.price}</span>
                <span className="text-gray-600 ml-2">per pack</span>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#7FFF00] flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full font-700 h-12 rounded-lg ${
                  plan.popular
                    ? "bg-[#7FFF00] text-[#0D0D0D] hover:bg-[#6FEF00]"
                    : "border-2 border-[#7FFF00] text-[#0D0D0D] hover:bg-[#7FFF00]/10"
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
