import React from 'react';
import { ArrowRight, Droplets, Sparkles, ShieldCheck, Waves, Target, CheckCircle2 } from 'lucide-react';

interface InspectionSectionProps {
  onNavigate?: (page: 'home' | 'about' | 'inspections' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const InspectionSection: React.FC<InspectionSectionProps> = ({ onNavigate }) => {
  return (
    <section className="bg-brand-black py-24 border-t border-white/10 tech-grid overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
             <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-12 bg-brand-red"></div>
                <span className="text-brand-red font-mono text-sm tracking-widest uppercase">
                  Specialisttjänster
                </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6 uppercase tracking-tight">
              Proaktivt Skydd & <br/> <span className="text-brand-red">Kristallklara Resultat</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-6 font-light">
              Vår teknik handlar om mer än att bara ta bort smuts. Vi erbjuder specialiserade behandlingar som skyddar fastighetens ytskikt på djupet och ger glaspartier en finish som traditionella metoder inte kan mäta sig med.
            </p>
            <ul className="space-y-3 mb-8">
                {[
                    'Algbehandling som neutraliserar sporer',
                    'Fönsterputs med 100% ultrarent vatten',
                    'Långtidsverkande skydd mot återväxt',
                    'Ränderfri finish på svåråtkomliga ytor'
                ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80 font-mono text-xs">
                        <div className="w-1.5 h-1.5 bg-brand-red"></div>
                        {item}
                    </li>
                ))}
            </ul>

            {/* Navigation Button */}
            <div className="flex flex-wrap gap-4 mt-8">
                <button 
                  onClick={() => onNavigate?.('maintenance')}
                  className="px-8 py-4 bg-brand-red text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-brand-black transition-all duration-300 flex items-center gap-3 group"
                >
                  UTFORSKA ALLA TJÄNSTER
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
          </div>

          {/* Right Column: Two Cards Side-by-Side */}
          <div className="order-1 lg:order-2 flex flex-col sm:flex-row gap-5 w-full">
            
            {/* Card 1: Algbehandling */}
            <div 
                onClick={() => onNavigate?.('maintenance', 'algae')}
                className="relative group flex-1 cursor-pointer overflow-hidden border border-white/10 shadow-2xl bg-brand-gray/50 backdrop-blur-sm"
            >
                 <div className="aspect-[4/5] sm:aspect-[3/4] relative overflow-hidden">
                     <img 
                        src="https://images.unsplash.com/photo-1585144155997-513689f2803b?q=80&w=2072&auto=format&fit=crop" 
                        alt="Algbehandling fastighet" 
                        className="object-cover w-full h-full grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    />
                    
                    {/* Tech UI Overlay */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start opacity-70">
                             <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-brand-red animate-pulse"></div>
                                <span className="font-mono text-[9px] tracking-widest text-white uppercase">SKYDD_LÄGE</span>
                             </div>
                             <span className="font-mono text-[9px] text-white/70 uppercase">AKTIV_KEMI</span>
                        </div>
                        
                        {/* Center Focus */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10 group-hover:text-brand-red/40 transition-colors duration-500">
                             <ShieldCheck strokeWidth={0.8} size={80} />
                        </div>
                    </div>

                    {/* Bottom Label */}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/90 to-transparent p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="text-brand-red font-mono text-[9px] uppercase tracking-widest mb-1 flex items-center gap-2">
                            <Droplets size={12} />
                            <span>Långtidsverkan</span>
                        </div>
                        <h3 className="text-white font-bold text-lg tracking-tight mb-2 uppercase">Algbehandling</h3>
                        <div className="flex items-center gap-2 text-xs text-white/50 group-hover:text-white transition-colors">
                            <span className="font-mono uppercase tracking-wider text-[10px]">Läs om metoden</span>
                            <ArrowRight size={12} />
                        </div>
                    </div>
                 </div>
                 {/* Corner decorations */}
                 <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-white/20 group-hover:border-brand-red transition-colors"></div>
                 <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-white/20 group-hover:border-brand-red transition-colors"></div>
            </div>

            {/* Card 2: Fönsterputs */}
            <div 
                onClick={() => onNavigate?.('maintenance', 'windows')}
                className="relative group flex-1 cursor-pointer overflow-hidden border border-white/10 shadow-2xl bg-brand-gray/50 backdrop-blur-sm"
            >
                 <div className="aspect-[4/5] sm:aspect-[3/4] relative overflow-hidden">
                     <img 
                        src="https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop" 
                        alt="Fönsterputsning höghus" 
                        className="object-cover w-full h-full grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    />
                    
                    {/* Tech UI Overlay */}
                    <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start opacity-70">
                             <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-brand-accent-500 animate-pulse"></div>
                                <span className="font-mono text-[9px] tracking-widest text-white uppercase">ULTRARENT_VATTEN</span>
                             </div>
                             <span className="font-mono text-[9px] text-white/70">PPM:000</span>
                        </div>
                        
                         {/* Center Focus */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10 group-hover:text-brand-accent-500/40 transition-colors duration-500">
                             <Sparkles strokeWidth={0.8} size={80} />
                        </div>
                    </div>

                    {/* Bottom Label */}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/90 to-transparent p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="text-brand-accent-500 font-mono text-[9px] uppercase tracking-widest mb-1 flex items-center gap-2">
                            <Waves size={12} />
                            <span>Ränderfritt</span>
                        </div>
                        <h3 className="text-white font-bold text-lg tracking-tight mb-2 uppercase">Fönsterputsning</h3>
                        <div className="flex items-center gap-2 text-xs text-white/50 group-hover:text-white transition-colors">
                            <span className="font-mono uppercase tracking-wider text-[10px]">Se detaljer</span>
                            <ArrowRight size={12} />
                        </div>
                    </div>
                 </div>
                 {/* Corner decorations */}
                 <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-white/20 group-hover:border-brand-accent-500 transition-colors"></div>
                 <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-white/20 group-hover:border-brand-accent-500 transition-colors"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InspectionSection;