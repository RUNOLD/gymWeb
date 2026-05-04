import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1666979290238-2d862b573345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB3b3Jrb3V0JTIwaW50ZW5zZXxlbnwxfHx8fDE3NjMxMTcyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Intense gym workout"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-4 py-2 bg-red-600/20 border border-red-600/50 rounded">
            <span className="text-red-500 uppercase tracking-wider">Elite Training for Leaders</span>
          </div>
          
          <h1 className="text-white mb-6">
            Build Your Empire.<br />
            Start With Your Body.
          </h1>
          
          <p className="text-zinc-300 mb-8 max-w-2xl">
            The ultimate training ground for entrepreneurs who refuse to compromise. 
            Where mental toughness meets physical dominance. Train like a champion, think like a CEO.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white group">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-900">
              Watch Video
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-zinc-800">
            <div>
              <div className="text-red-600 mb-1">500+</div>
              <div className="text-zinc-400">Elite Members</div>
            </div>
            <div>
              <div className="text-red-600 mb-1">24/7</div>
              <div className="text-zinc-400">Access</div>
            </div>
            <div>
              <div className="text-red-600 mb-1">15K sqft</div>
              <div className="text-zinc-400">Training Space</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
