function Pricing() {
    const plans = [
      {
        name: "Starter",
        price: "₹499",
        features: [
          "50 AI Requests",
          "Email Support",
          "Basic Analytics",
        ],
        popular: false,
      },
      {
        name: "Pro",
        price: "₹999",
        features: [
          "Unlimited Requests",
          "AI Image Generator",
          "Priority Support",
          "Advanced Analytics",
        ],
        popular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        features: [
          "Unlimited Everything",
          "Dedicated Manager",
          "24/7 Support",
          "Team Access",
        ],
        popular: false,
      },
    ];
  
    return (
      <section
        id="pricing"
        className="py-24 px-6 bg-gray-950"
      >
        <div className="max-w-7xl mx-auto">
  
          <h2 className="text-5xl font-bold text-center">
            Simple Pricing
          </h2>
  
          <p className="text-gray-400 text-center mt-4">
            Choose the perfect plan for your business.
          </p>
  
          <div className="grid md:grid-cols-3 gap-8 mt-16">
  
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-3xl border transition duration-300 hover:-translate-y-3 ${
                  plan.popular
                    ? "border-violet-500 bg-gray-900"
                    : "border-white/10 bg-gray-900"
                }`}
              >
  
                {plan.popular && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 bg-violet-600 px-4 py-2 rounded-full text-sm">
                    Most Popular
                  </span>
                )}
  
                <h3 className="text-3xl font-bold">
                  {plan.name}
                </h3>
  
                <p className="text-5xl font-bold mt-6">
                  {plan.price}
                  {plan.price !== "Custom" && (
                    <span className="text-lg text-gray-400">
                      /mo
                    </span>
                  )}
                </p>
  
                <ul className="mt-8 space-y-4 text-gray-300">
                  {plan.features.map((feature, i) => (
                    <li key={i}>
                      ✅ {feature}
                    </li>
                  ))}
                </ul>
  
                <button
                  className={`w-full mt-10 py-3 rounded-xl font-semibold ${
                    plan.popular
                      ? "bg-violet-600 hover:bg-violet-700"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}
                >
                  Get Started
                </button>
  
              </div>
            ))}
  
          </div>
        </div>
      </section>
    );
  }
  
  export default Pricing;