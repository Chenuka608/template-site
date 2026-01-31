// src/components/Services.jsx
import { Home, Building2, ShieldAlert, ArrowRight } from 'lucide-react';

const services = [
  {
    title: "Emergency Repairs",
    desc: "Rapid response for power cuts, sparking sockets, and urgent electrical faults.",
    icon: <ShieldAlert size={24} />,
    image: "/assets/van.jpg", 
    tag: "24/7"
  },
  {
    title: "Domestic Wiring",
    desc: "Full house rewires, fuse board upgrades, and additional socket installations.",
    icon: <Home size={24} />,
    image: "/assets/elec4.jpg",
  },
  {
    title: "Commercial Fit-outs",
    desc: "Comprehensive electrical infrastructure for offices, retail, and warehouses.",
    icon: <Building2 size={24} />,
    image: "/assets/elec5.png",
  },
];

const Services = () => {
  return (
    <section className="w-full bg-slate-50 py-16 lg:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12 text-center lg:text-left">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-500 mb-4">
            Our Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">
            Professional Services
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              {/* 1. TOP: Image Area (Full Visibility) */}
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {service.tag && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-slate-900 text-[9px] font-black px-2 py-1 uppercase tracking-widest shadow-lg">
                    {service.tag}
                  </div>
                )}
                {/* Subtle gradient just to help the icon pop if it overlaps */}
                <div className="absolute inset-0 bg-black/5" />
              </div>

              {/* 2. BOTTOM: Content Area (Clean White Background) */}
              <div className="p-8 relative">
                {/* Floating Icon */}
                <div className="absolute -top-6 right-8 bg-slate-900 text-yellow-400 p-4 rounded-lg shadow-xl group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors duration-300">
                  {service.icon}
                </div>

                <h3 className="text-lg font-black text-slate-900 uppercase mb-3 tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-sm text-slate-500 leading-relaxed font-medium mb-6">
                  {service.desc}
                </p>

                <button className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest group/btn hover:text-yellow-600 transition-colors">
                  View Service Detail
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button className="bg-slate-900 text-white px-10 py-5 rounded-sm font-black text-[10px] uppercase tracking-widest hover:bg-yellow-500 hover:text-slate-900 transition-all shadow-xl">
            See All Electrical Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;