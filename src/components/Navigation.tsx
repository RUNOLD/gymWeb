import { Dumbbell } from "lucide-react";
import { Button } from "./ui/button";

export function Navigation() {
  return (
    <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Dumbbell className="w-8 h-8 text-red-600" />
            <span className="text-white tracking-tight">APEX GYM</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-zinc-400 hover:text-white transition-colors">Home</a>
            <a href="#programs" className="text-zinc-400 hover:text-white transition-colors">Programs</a>
            <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="text-zinc-400 hover:text-white transition-colors">Contact</a>
          </div>

          <Button className="bg-red-600 hover:bg-red-700 text-white">
            Join Now
          </Button>
        </div>
      </div>
    </nav>
  );
}
