import { Button } from "./ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "79",
    description: "For those beginning their journey",
    features: [
      "24/7 Gym Access",
      "Basic Equipment",
      "Locker Room Access",
      "Mobile App Access",
      "Community Support"
    ]
  },
  {
    name: "Elite",
    price: "149",
    description: "For serious athletes",
    popular: true,
    features: [
      "Everything in Starter",
      "Personal Training (4 sessions/month)",
      "Nutrition Consultation",
      "Recovery Zone Access",
      "Priority Booking",
      "Guest Passes (2/month)"
    ]
  },
  {
    name: "Champion",
    price: "299",
    description: "For those who demand excellence",
    features: [
      "Everything in Elite",
      "Unlimited Personal Training",
      "Custom Meal Plans",
      "Private Training Area",
      "Executive Lounge Access",
      "Unlimited Guest Passes",
      "Priority Support"
    ]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wider">Pricing Plans</span>
          <h2 className="text-white mt-4 mb-4">
            Invest In Yourself
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Choose the membership that matches your ambition. All plans include access to our world-class facility.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-zinc-900 rounded-lg p-8 border-2 ${
                plan.popular ? 'border-red-600' : 'border-zinc-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 px-4 py-1 rounded">
                  <span className="text-white uppercase tracking-wider">Most Popular</span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white mb-2">{plan.name}</h3>
                <p className="text-zinc-400">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-red-600">$</span>
                  <span className="text-white">{plan.price}</span>
                  <span className="text-zinc-400">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                }`}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-zinc-400">
            Need a custom plan for your team? 
            <a href="#contact" className="text-red-600 hover:text-red-500 ml-2">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  );
}
