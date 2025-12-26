import React from 'react';
import { Sparkles, Droplets, TrendingUp, Maximize, Hexagon, CloudRain, Waves } from 'lucide-react';
import { SectionId } from '../types';

interface InfoSectionProps {
  onNavigate?: (page: 'home' | 'about' | 'inspections' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const features = [
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "KOSTNADSEFFEKTIVT",
    desc: "Upp till 50% lägre kostnad jämfört med traditionell lift eller ställning vid komplexa objekt.",
    target: { page: 'drones' as const }
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "ULTRARENT VATTEN",
    desc: "Vi tvättar fönster och glaspartier med avjoniserat vatten. Det torkar helt fläckfritt utan att lämna ränder.",
    target: { page: 'drones' as const }
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "SKONSAM KEMI",
    desc: "Vi använder 100% biologiskt nedbrytbara och miljövänliga medel. Skonsamt mot fasaden och naturen, men effektivt mot påväxt.",
    target: { page: 'drones' as const }
  },
  {
    icon: <CloudRain className="w-6 h-6" />,
    title: "TAKTVÄTT",
    desc: "Eliminera mossa och påväxt på ett säkert sätt från luften. Förlänger takets livslängd avsevärt genom skonsam behandling.",
    target: { page: 'maintenance' as const, sub: 'roof' }
  },
  {
    icon: <Waves className="w-6 h-6" />,
    title: "FASADTVÄTT",
    desc: "Modern Softwash-teknik via drönare som rengör på djupet utan att skada underlaget eller pressa in fukt i fasaden.",
    target: { page: 'maintenance' as const, sub: 'facade' }
  },
  {
    icon: <Maximize className="w-6 h-6" />,
    title: "FÖNSTERPUTS",
    desc: "Vi når de mest svåråtkomliga fönstren och atriumtaken med precision och ett perfekt, ränderfritt slutresultat.",
    target: { page: 'maintenance' as const, sub: 'windows' }
  }
];

const InfoSection: React.FC<InfoSectionProps> = ({ onNavigate }) => {
  return (
    <section id={SectionId.TECHNOLOGY} className="bg-[#0A0A0A] pt-16 pb-32 border-t border-white/5 relative overflow-hidden">
      
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- PARTNERS / TRUSTED BY SECTION --- */}
        <div className="mb-24 pb-8 border-b border-white/5">
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest text-center mb-8">I SAMARBETE MED BRANSCHLEDANDE AKTÖRER</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {['ELSÄKERHETSVERKET', 'SEB', 'LÄNSFÖRSÄKRINGAR', 'GÖTEBORG ENERGI', 'SOLARFLEX', 'MILECTRA', 'TRANSPORTSTYRELSEN'].map((partner, i) => (
                    <span key={i} className="font-mono font-bold text-sm text-white/60 hover:text-white transition-colors cursor-default tracking-widest">
                        {partner}
                    </span>
                ))}
            </div>
        </div>


        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
               <Hexagon className="w-3 h-3 text-brand-red fill-brand-red" />
               <span className="text-brand-red font-mono text-xs font-bold tracking-widest uppercase">Kärnteknologi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight leading-none">
              Teknologi för<br/> <span className="text-white/40">krävande miljöer</span>
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed font-light border-l border-brand-red/50 pl-6">
              Vi kombinerar gedigna traditionella hantverksmetoder med modern drönarteknik för behandling av tak, fasader och fönster. Genom att integrera dessa tekniker arbetar vi både effektivare och mer prisvärt än vid enbart manuellt arbete, och når svåråtkomliga ytor med kirurgisk precision utan behov av kostsamma ställningar och liftar.
            </p>
          </div>
          <div className="text-right hidden md:block">
             <div className="font-mono text-brand-red text-xs mb-2 tracking-widest">SYSTEMÖVERSIKT</div>
             <div className="w-32 h-1 bg-white/10 ml-auto flex">
               <div className="w-2/3 h-full bg-brand-red"></div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate?.(item.target.page, (item.target as any).sub)}
              className="bg-[#0F0F10] p-8 border border-white/5 hover:border-brand-red/40 transition-all duration-300 group relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="font-mono text-4xl font-bold text-white outline-text">0{idx + 1}</span>
              </div>
              
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase font-sans group-hover:text-brand-red transition-colors">{item.title}</h3>
              <p className="text-white/60 leading-relaxed text-base font-light">
                {item.desc}
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-mono text-brand-red opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                LÄS MER <ChevronRightIcon size={14} />
              </div>

              {/* Corner Accents */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-brand-red/0 via-brand-red/50 to-brand-red/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Internal icon for the link
const ChevronRightIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export default InfoSection;