import { Target, Zap, Trophy, Brain } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Peak Performance",
    description: "Train with precision. Every workout engineered to maximize results and minimize wasted time."
  },
  {
    icon: Brain,
    title: "Mental Fortitude",
    description: "Build the discipline that translates from the gym floor to the boardroom. Mindset is everything."
  },
  {
    icon: Zap,
    title: "High-Intensity Focus",
    description: "No distractions. No excuses. Just pure, focused training designed for ambitious individuals."
  },
  {
    icon: Trophy,
    title: "Champion Mindset",
    description: "Surround yourself with winners. Network with entrepreneurs who are building empires."
  }
];

export function Benefits() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wider">Why Choose Apex</span>
          <h2 className="text-white mt-4 mb-4">
            Where Ambition Meets Action
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            This isn't just a gym. It's a proving ground for the next generation of leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 p-8 rounded-lg hover:border-red-600/50 transition-colors group"
            >
              <div className="w-14 h-14 bg-red-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/20 transition-colors">
                <benefit.icon className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-white mb-3">{benefit.title}</h3>
              <p className="text-zinc-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
