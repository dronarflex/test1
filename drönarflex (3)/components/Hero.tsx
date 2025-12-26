import React from 'react';
import { SectionId } from '../types';
import { ArrowRight, Calendar, Phone, MessageSquare } from 'lucide-react';

interface HeroProps {
  onNavigate?: (page: 'home' | 'about' | 'inspections' | 'drones' | 'maintenance' | 'contact') => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  // Uppdaterad till den specifika lokala bilden som efterfrågades
  const backgroundImage = "hero-drone.png";

  return (
    <section id={SectionId.HOME} className="relative h-screen w-full flex items-center overflow-hidden bg-[#020617]">
      
      {/* HUD Elements (Corners) - Decorative technical lines */}
      <div className="absolute top-24 left-6 w-8 h-8 border-t border-l border-white/20 z-20 hidden md:block"></div>
      <div className="absolute top-24 right-6 w-8 h-8 border-t border-r border-white/20 z-20 hidden md:block"></div>
      <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-white/20 z-20 hidden md:block"></div>
      <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-white/20 z-20 hidden md:block"></div>

      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt="" 
          className="w-full h-full object-cover opacity-60 grayscale contrast-125 transition-transform duration-[10s] hover:scale-110" 
        />
        
        {/* Tech Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>
        
        {/* Dark Radial and Linear Gradients for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/60 to-transparent" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#020617]/80" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-6 mt-20">
        <div className="max-w-4xl">
          {/* Added back the tagline as requested */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in">
            <div className="h-[1px] w-12 bg-brand-red"></div>
            <span className="text-brand-red font-mono text-xs font-bold tracking-[0.3em] uppercase">
              Industriell drönarteknik
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight sm:tracking-tighter text-white mb-8 leading-[0.9] drop-shadow-lg uppercase break-words">
            FRAMTIDENS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">FASTIGHETSTVÄTT</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-100 mb-12 font-medium leading-relaxed max-w-3xl border-l-2 border-brand-red/50 pl-6 drop-shadow-md">
            Säkrare. Snabbare. Smartare. Genom att kombinera beprövat hantverk med innovativ drönarteknik erbjuder vi en komplett rengöringslösning som eliminerar behovet av ställningar och liftar - smidigare för dig och skonsamt för plånboken.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <button 
              onClick={() => onNavigate?.('contact')}
              className="px-8 py-4 bg-brand-red text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-brand-black transition-all duration-300 flex items-center justify-center gap-3 group border border-brand-red shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              BOKA OFFERT
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="tel:0709927013"
              className="px-8 py-4 border border-white/40 text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-brand-black transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 group"
            >
              <Phone className="w-4 h-4 text-white group-hover:text-brand-black transition-colors" />
              RING 070 992 70 13
              <MessageSquare className="w-4 h-4 text-white/70 group-hover:text-brand-black transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* Tech Overlay Data (Right Side) */}
      <div className="absolute bottom-12 right-12 hidden md:block font-mono text-[10px] text-brand-red text-right space-y-2 drop-shadow-md font-bold">
        <div className="flex items-center justify-end gap-2">
           <span className="animate-pulse w-2 h-2 bg-brand-red rounded-full"></span>
           <p>SYSTEMSTATUS: ONLINE</p>
        </div>
        <p>MAXHÖJD: 120M</p>
        <p>VINDTÅLIGHET: {'<'}12 M/S</p>
        <p>KOORDINATER: 57.7089° N, 11.9746° E</p>
      </div>
    </section>
  );
};

export default Hero;