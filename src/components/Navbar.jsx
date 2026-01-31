// src/components/Navbar.jsx
import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Emergency', href: '#emergency' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col">
          <span className="text-2xl font-black text-slate-900 leading-none tracking-tighter uppercase">Demo</span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-500 uppercase">Electrical</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 font-semibold text-slate-600">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-yellow-500 transition-colors uppercase text-sm tracking-widest">
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle & Call Button */}
        <div className="flex items-center gap-4">
          <a href="tel:02037693489" className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full font-bold hover:bg-yellow-500 hover:text-slate-900 transition-all">
            <Phone size={16} />
            <span className="text-sm">070 000 000 00</span>
          </a>
          
          <button 
            className="p-2 text-slate-900 hover:bg-slate-50 rounded-lg transition-colors md:hidden"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={32} />
          </button>
        </div>
      </div>

      {/* --- MOBILE DRAWER START --- */}
      
      {/* Dark Overlay/Backdrop (The remaining 1/4) */}
      <div 
        className={`fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* The 3/4 Drawer */}
      <div className={`fixed top-0 right-0 z-[100] h-full w-[75%] max-w-[400px] bg-white shadow-2xl transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          {/* Close Icon */}
          <div className="flex justify-end mb-8">
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-500 hover:text-slate-900"
            >
              <X size={32} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-slate-900 border-b border-slate-50 pb-4 hover:text-yellow-500"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Call to Action at Bottom */}
          <div className="mt-auto">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Emergency Support</p>
            <a 
              href="tel:02037693489" 
              className="bg-yellow-400 text-slate-900 flex items-center justify-center gap-3 py-4 rounded-xl text-lg font-black shadow-lg hover:bg-yellow-500 transition-all"
            >
              <Phone size={20} fill="currentColor" />
              0203 769 3489
            </a>
          </div>
        </div>
      </div>
      {/* --- MOBILE DRAWER END --- */}
    </nav>
  );
};

export default Navbar;