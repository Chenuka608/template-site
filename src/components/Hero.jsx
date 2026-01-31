// src/components/Hero.jsx
import { ArrowRight, ShieldCheck, Clock, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-10 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
          
          {/* 1. TEXT CONTENT */}
          <div className="flex-[1.2] text-center lg:text-left order-2 lg:order-1">
            
            {/* 24/7 Badge - Solid Yellow */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 px-3 py-1 rounded-sm mb-6 shadow-sm">
              <Zap size={12} className="text-slate-900 fill-slate-900" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">
                24/7 Emergency Support
              </span>
            </div>

            {/* Headline - Black & Yellow mix, slightly smaller */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1] mb-6 uppercase tracking-tight">
              Safe. <span className="text-yellow-500">Fast.</span> <br className="hidden sm:block" />
              Professional <span className="text-slate-400 font-medium italic lowercase tracking-normal">Solutions.</span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-500 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
              NICEIC certified experts providing premium electrical services. 
              Available 24/7 for emergency repairs and commercial installations across London.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-3 hover:bg-yellow-500 hover:text-slate-900 transition-all text-xs uppercase tracking-widest shadow-md">
                Get a Free Quote
                <ArrowRight size={16} />
              </button>
              
              <div className="flex items-center gap-3 py-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-200" />
                  ))}
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  Trusted by 100+ Clients
                </p>
              </div>
            </div>

            {/* Trust Row */}
            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-yellow-500" size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">NICEIC Gold</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-yellow-500" size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">60 Min Response</span>
              </div>
            </div>
          </div>

          {/* 2. IMAGE CONTENT - Scaled down */}
          <div className="flex-1 order-1 lg:order-2">
            <div className="relative w-full max-w-[400px] lg:max-w-[450px] mx-auto">
              <div className="rounded-xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[4/5] border-4 border-slate-50">
                <img 
                  src="/assets/elec.jpg" 
                  alt="Electrical Service" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Emergency Tag */}
              <div className="absolute -bottom-4 -right-2 bg-slate-900 text-white px-4 py-3 rounded-sm shadow-xl hidden sm:block">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-400">Live Now</p>
                <p className="text-[9px] font-medium text-slate-300 uppercase">Available 24/7</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;