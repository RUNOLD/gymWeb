import { Dumbbell, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Dumbbell className="w-8 h-8 text-red-600" />
              <span className="text-white tracking-tight">APEX GYM</span>
            </div>
            <p className="text-zinc-400 mb-6 max-w-md">
              The premier training facility for entrepreneurs who refuse to settle. 
              Build your empire from the ground up.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center hover:border-red-600 transition-colors">
                <Instagram className="w-5 h-5 text-zinc-400" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center hover:border-red-600 transition-colors">
                <Twitter className="w-5 h-5 text-zinc-400" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center hover:border-red-600 transition-colors">
                <Facebook className="w-5 h-5 text-zinc-400" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-zinc-400 hover:text-red-600 transition-colors">Home</a></li>
              <li><a href="#programs" className="text-zinc-400 hover:text-red-600 transition-colors">Programs</a></li>
              <li><a href="#pricing" className="text-zinc-400 hover:text-red-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-red-600 transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span className="text-zinc-400">123 Business Ave, NYC</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span className="text-zinc-400">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span className="text-zinc-400">info@apexgym.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500">© 2025 Apex Gym. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-red-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-zinc-500 hover:text-red-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
