// src/components/Footer.jsx
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-6">
            {/* MATCHING NAVBAR LOGO STYLE */}
            <div className="flex items-center">
              <span className="text-xl font-black tracking-tighter text-white uppercase italic">
                Demo <span className="text-yellow-400">Electrical</span>
              </span>
            </div>
            
            <p className="text-sm leading-relaxed max-w-sm">
              NICEIC certified electrical contractors. Delivering safety, 
              precision, and 24/7 reliability for domestic and commercial projects.
            </p>
            
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-yellow-400 hover:text-slate-900 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-black uppercase text-[10px] tracking-[0.2em] mb-6 border-l-2 border-yellow-400 pl-3">
              Our Services
            </h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Emergency Repair</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Domestic Wiring</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Commercial Fit-out</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">EICR Testing</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-black uppercase text-[10px] tracking-[0.2em] mb-6 border-l-2 border-yellow-400 pl-3">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-yellow-400 shrink-0" />
                <span>123 Electrical Way, Canary Wharf,<br />London, E14 5AB</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-yellow-400 shrink-0" />
                <span className="font-bold text-white">0800 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-yellow-400 shrink-0" />
                <span>office@demoelectrical.co.uk</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="lg:col-span-3 bg-slate-800/50 p-6 rounded-lg border border-slate-800">
            <h4 className="text-white font-black uppercase text-[10px] tracking-[0.2em] mb-4">Availability</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-tighter">
                <span>Mon - Fri:</span>
                <span className="text-white font-bold">08:00 - 18:00</span>
              </div>
              <div className="flex justify-between text-xs uppercase tracking-tighter">
                <span>Saturday:</span>
                <span className="text-white font-bold">09:00 - 14:00</span>
              </div>
              <div className="pt-2 mt-2 border-t border-slate-700 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase text-yellow-400">Emergency 24/7 Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 text-center md:text-left">
            © {currentYear} Demo Electrical Solutions LTD. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;