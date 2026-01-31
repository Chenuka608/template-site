// src/components/About.jsx
import { CheckCircle2, Award, Users, HardHat } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years Experience", value: "15+", icon: <Award size={20} /> },
    { label: "Happy Clients", value: "1.2k", icon: <Users size={20} /> },
    { label: "Projects Done", value: "3k+", icon: <HardHat size={20} /> },
  ];

  return (
    <section className="w-full bg-white py-16 lg:py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* 1. IMAGE SIDE */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/elec6.jpeg" 
                alt="Our Professional Team" 
                className="w-full h-[300px] sm:h-[450px] object-cover"
              />
              {/* Experience Badge */}
              <div className="absolute bottom-6 left-6 bg-yellow-400 p-6 rounded-sm shadow-xl hidden sm:block">
                <p className="text-3xl font-black text-slate-900 leading-none">15+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-800 mt-1">Years of <br /> Excellence</p>
              </div>
            </div>
            {/* Background Decorative Element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-slate-50 -z-10 rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[16px] border-yellow-400/10 rounded-full -z-10" />
          </div>

          {/* 2. TEXT SIDE */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="h-[2px] w-8 bg-yellow-500"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                Established Since 2009
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight mb-8 leading-tight">
              Your Trusted <span className="text-yellow-500">Local</span> <br className="hidden sm:block" /> Electrical Partners
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 font-medium">
              We are a team of NICEIC-certified electrical contractors dedicated to providing the highest standards of safety and craftsmanship. Whether it's a small domestic repair or a large-scale commercial installation, we bring precision and integrity to every wire we touch.
            </p>

            {/* Feature List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Fully Insured & Certified",
                "24/7 Emergency Support",
                "Transparent Fixed Pricing",
                "All Work Guaranteed"
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-center lg:justify-start gap-3">
                  <CheckCircle2 className="text-yellow-500" size={18} />
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-8 border-t border-slate-100">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start">
                  <div className="text-yellow-500 mb-1">{stat.icon}</div>
                  <p className="text-xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;