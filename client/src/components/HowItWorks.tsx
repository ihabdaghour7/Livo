export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Flavor",
      description: "Select from our range of flavors, proteins, vitamins, or electrolytes tailored to your lifestyle",
    },
    {
      number: "02",
      title: "Twist & Attach",
      description: "Securely attach the LIVO cap to any standard water bottle—universal compatibility, zero learning curve",
    },
    {
      number: "03",
      title: "Press & Release",
      description: "Press the cap to release the concentrated formula directly into your water",
    },
    {
      number: "04",
      title: "Shake & Enjoy",
      description: "Give it a quick shake and enjoy your personalized, functional beverage instantly",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-6" style={{ fontWeight: 900 }}>
            How It Works
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Four simple steps to transform your hydration routine
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className="glass p-8 h-full flex flex-col border border-[#D4AF37]/20 bg-[#1A1A1A]/50">
                {/* Step Number */}
                <div className="text-6xl font-bold text-[#D4AF37] mb-4 leading-none" style={{ fontWeight: 900 }}>
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-gray-300 leading-relaxed flex-grow">
                  {step.description}
                </p>
              </div>

              {/* Connector Line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-1 bg-gradient-to-r from-[#D4AF37] to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
