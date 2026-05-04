import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Strength & Power",
    description: "Build raw strength and explosive power. Compound movements, progressive overload, and proven methodologies.",
    image: "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjBkYXJrfGVufDF8fHx8MTc2MzA0MDM0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "8 Weeks"
  },
  {
    title: "Executive Athlete",
    description: "Designed for busy entrepreneurs. High-efficiency workouts that deliver maximum results in minimal time.",
    image: "https://images.unsplash.com/photo-1586111275174-618981561f39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzc21hbiUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2MzExNzI1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "12 Weeks"
  },
  {
    title: "Combat Conditioning",
    description: "Unleash your inner warrior. Fight-inspired training that builds unbreakable confidence and conditioning.",
    image: "https://images.unsplash.com/photo-1594269807754-7b7926246d65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5pbmclMjBwb3dlcnxlbnwxfHx8fDE3NjMxMTcyNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duration: "10 Weeks"
  }
];

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wider">Training Programs</span>
          <h2 className="text-white mt-4 mb-4">
            Forge Your Path
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Choose your battlefield. Each program designed to push you beyond your limits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 hover:border-red-600/50 transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                <div className="absolute top-4 right-4 bg-red-600 px-3 py-1 rounded">
                  <span className="text-white">{program.duration}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-white mb-3">{program.title}</h3>
                <p className="text-zinc-400 mb-6">{program.description}</p>
                <Button variant="ghost" className="text-red-600 hover:text-red-500 hover:bg-red-600/10 p-0 h-auto group/btn">
                  Learn More 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
