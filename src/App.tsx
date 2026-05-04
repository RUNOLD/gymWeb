import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { Programs } from "./components/Programs";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <Benefits />
      <Programs />
      <Pricing />
      <Footer />
    </div>
  );
}
