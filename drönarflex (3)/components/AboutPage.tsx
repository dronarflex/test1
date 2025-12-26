import React from 'react';
import { Target, Shield, Cpu, Users, Globe, ArrowRight, Award, History, Droplets, ThermometerSun, Zap, Sun, Waves, CloudRain, Sparkles, Fan } from 'lucide-react';

interface AboutPageProps {
  onNavigate?: (page: 'home' | 'about' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#020617] min-h-screen text-white overflow-hidden font-sans selection:bg-brand-red selection:text-white">
      
      {/* --- HERO SECTION: MANIFESTO --- */}
      <div className="relative pt-32 pb-20 border-b border-white/5">
        
        {/* Background Texture */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl">
             <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-brand-red"></div>
                <span className="text-brand-red font-mono text-sm tracking-widest uppercase font-bold">
                  Vår Historia & Vision
                </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-12 leading-[0.9] uppercase">
              VI BYGGER <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-600">FRAMTIDENS FASTIGHETSVÅRD</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
                <div className="space-y-6">
                    <p className="text-xl text-gray-300 font-light leading-relaxed">
                       Drönarflex grundades 2021 som en direkt respons på de utmaningar vi såg hos våra kunder inom solenergibranschen. Som en avknoppning från teknikbolaget Solarflex insåg vi snabbt att fastighetsägare satt fast i föråldrade, dyra och riskfyllda underhållmetoder.
                    </p>
                    <p className="text-xl text-gray-300 font-light leading-relaxed">
                       Medan tekniken i övrigt rusade framåt, klättrade människor fortfarande på stegar och byggde ställningar som på 1800-talet. Vi bestämde oss för att ändra på det.
                    </p>
                </div>
                <div className="space-y-8">
                    <p className="text-gray-400 leading-relaxed text-base border-l-2 border-brand-red pl-6 py-2">
                       Vi är inte ett städföretag. Vi är ett teknikbolag som löser ett smutsigt problem. Genom att kombinera industriell drönarteknik med hållbara metoder har vi skapat en ny standard för fastighetsunderhåll.
                    </p>
                    
                    {/* Tech Specs List */}
                    <div className="grid grid-cols-2 gap-y-4 font-mono text-[10px] tracking-[0.2em] uppercase font-bold">
                        <div className="flex flex-col gap-1">
                            <span className="text-white/30">EST:</span>
                            <span className="text-brand-red">2021</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-white/30">HQ:</span>
                            <span className="text-brand-red">GÖTEBORG</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-white/30">OPERATIV RADIE:</span>
                            <span className="text-brand-red">HELA SVERIGE</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-white/30">ORIGIN:</span>
                            <span className="text-brand-red">SOLARFLEX SPIN-OFF</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- VALUES GRID: VÅRA GRUNDPELARE --- */}
      <section className="py-24 relative bg-black/20">
         <div className="container mx-auto px-6">
            <div className="mb-12">
                 <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-2">Våra Grundpelare</h2>
                 <div className="h-1 w-20 bg-brand-red"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Value 1: Människan Först */}
                <div className="bg-[#050914] p-10 border border-white/5 group hover:border-brand-red/30 transition-all duration-500 relative overflow-hidden h-full flex flex-col">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Shield size={120} strokeWidth={0.5} />
                    </div>
                    <div className="w-14 h-14 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-8 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                        <Users className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Människan Först</h3>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">
                        Tekniken finns till för att skydda människan. Vårt primära mål är att eliminera riskfyllda arbetsmoment på hög höjd. Genom att flytta upp arbetet i luften och hålla operatören tryggt på marken ser vi till att ingen behöver riskera livet för en ren fasad eller ett tätt tak.
                    </p>
                </div>

                {/* Value 2: Precision genom Data */}
                <div className="bg-[#050914] p-10 border border-white/5 group hover:border-brand-red/30 transition-all duration-500 relative overflow-hidden h-full flex flex-col">
                     <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Target size={120} strokeWidth={0.5} />
                    </div>
                    <div className="w-14 h-14 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-8 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                        <Cpu className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Precision genom Data</h3>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">
                        Vi gissar inte. Vi mäter. Varje uppdrag planeras med digital precision och GPS-koordinater. Genom vår bakgrund inom solcellsteknik är vi vana vid att hantera krävande miljöer där varje kvadratmeter räknas. Vi säkerställer att rätt behandling appliceras på rätt plats, med kirurgisk exakthet.
                    </p>
                </div>

                {/* Value 3: Hållbarhet i Varje Flygning */}
                <div className="bg-[#050914] p-10 border border-white/5 group hover:border-brand-red/30 transition-all duration-500 relative overflow-hidden h-full flex flex-col">
                     <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Globe size={120} strokeWidth={0.5} />
                    </div>
                    <div className="w-14 h-14 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-8 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                        <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Hållbarhet i Varje Flygning</h3>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">
                        Vi tror på renhet utan kompromisser. Genom att använda ultra-rent vatten och biologiskt nedbrytbara medel minimerar vi vår påverkan på naturen. Våra drönare drivs till 100 % av el – vi ersätter tunga, dieseldrivna liftar med tyst och fossilfri teknik.
                    </p>
                </div>

            </div>
         </div>
      </section>

      {/* --- DATABASE: OPERATIVA OMRÅDEN --- */}
      <section className="py-24 bg-[#02050e] tech-grid">
         <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                 <div>
                    <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">Databas: Operativa Områden</h2>
                    <p className="text-brand-red font-mono text-xs uppercase tracking-[0.3em] font-bold">Utvalda segment från vår verksamhet</p>
                </div>
                <div className="hidden md:block">
                     <div className="flex gap-4 font-mono text-[10px] text-white/40 uppercase font-bold">
                        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-red"></div> TOTAL_PROJECTS: 142+</span>
                        <span>REACH: NATIONWIDE (Sverige)</span>
                        <span>STATUS: ACTIVE</span>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card 01: Fasadtvätt */}
              <div 
                onClick={() => onNavigate?.('maintenance', 'facade')}
                className="relative group h-[350px] overflow-hidden border border-white/10 bg-[#0A0A0A] cursor-pointer"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1558442074-3c19857bc1d5?q=80&w=2070&auto=format&fit=crop" 
                   alt="Fasadtvätt" 
                   className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-90"></div>
                 
                 <div className="absolute top-6 right-6">
                     <div className="bg-brand-red px-3 py-1 text-[10px] font-mono text-white font-bold">01</div>
                 </div>

                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center gap-3 mb-2 text-brand-red">
                        <Waves size={20} />
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Fasadtvätt & Softwash</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                        Precisionsrengöring av alla typer av fasader. Vi tar bort alger och smuts på djupet utan att skada underlaget eller pressa in fukt.
                    </p>
                    <div className="flex items-center gap-2 text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        UTFÖRSKA TJÄNSTEN <ArrowRight size={14} />
                    </div>
                 </div>
              </div>

               {/* Card 02: Taktvätt */}
              <div 
                onClick={() => onNavigate?.('maintenance', 'roof')}
                className="relative group h-[350px] overflow-hidden border border-white/10 bg-[#0A0A0A] cursor-pointer"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop" 
                   alt="Taktvätt" 
                   className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-90"></div>
                 
                  <div className="absolute top-6 right-6">
                     <div className="bg-brand-red px-3 py-1 text-[10px] font-mono text-white font-bold">02</div>
                 </div>

                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center gap-3 mb-2 text-brand-red">
                        <CloudRain size={20} />
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Taktvätt & Mossbekämpning</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                        Effektiv behandling av takytor från luften. Vi eliminerar påväxt och förlänger takets livslängd utan mekaniskt slitage.
                    </p>
                    <div className="flex items-center gap-2 text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        UTFÖRSKA TJÄNSTEN <ArrowRight size={14} />
                    </div>
                 </div>
              </div>

              {/* Card 03: Drönartvätt & Teknik (Updated to link to Drones page) */}
              <div 
                onClick={() => onNavigate?.('drones')}
                className="relative group h-[350px] overflow-hidden border border-white/10 bg-[#0A0A0A] cursor-pointer"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2070&auto=format&fit=crop" 
                   alt="Drönartvätt" 
                   className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-90"></div>
                 
                  <div className="absolute top-6 right-6">
                     <div className="bg-brand-red px-3 py-1 text-[10px] font-mono text-white font-bold">03</div>
                 </div>

                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center gap-3 mb-2 text-brand-red">
                        <Fan size={20} />
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Drönartvätt & Innovation</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                        Revolutionerande fastighetsrengöring med industriell drönarteknik. Säkrare, snabbare och oslagbar åtkomst till svåra ytor.
                    </p>
                    <div className="flex items-center gap-2 text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        UTFÖRSKA TEKNIKEN <ArrowRight size={14} />
                    </div>
                 </div>
              </div>

              {/* Card 04: Fönsterputsning */}
              <div 
                onClick={() => onNavigate?.('maintenance', 'windows')}
                className="relative group h-[350px] overflow-hidden border border-white/10 bg-[#0A0A0A] cursor-pointer"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop" 
                   alt="Fönsterputsning" 
                   className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-90"></div>
                 
                  <div className="absolute top-6 right-6">
                     <div className="bg-brand-red px-3 py-1 text-[10px] font-mono text-white font-bold">04</div>
                 </div>

                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center gap-3 mb-2 text-brand-red">
                        <Sparkles size={20} />
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Fönsterputsning</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                        Skinande rena glaspartier och atriumtak, även på höjder där traditionella metoder blir för dyra eller komplicerade.
                    </p>
                    <div className="flex items-center gap-2 text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        UTFÖRSKA TJÄNSTEN <ArrowRight size={14} />
                    </div>
                 </div>
              </div>

           </div>
         </div>
      </section>

      {/* --- STATS FOOTER --- */}
      <section className="bg-brand-red text-white py-16">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-center gap-8 divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="flex-1 text-center w-full pt-4 md:pt-0">
                 <div className="flex items-center justify-center gap-2 mb-1">
                    <History size={20} className="text-white/70" />
                    <div className="text-4xl font-black tracking-tight">142+</div>
                 </div>
                 <div className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Projekt Genomförda</div>
              </div>
              <div className="flex-1 text-center w-full pt-8 md:pt-0">
                 <div className="flex items-center justify-center gap-2 mb-1">
                    <Users size={20} className="text-white/70" />
                    <div className="text-4xl font-black tracking-tight">100%</div>
                 </div>
                 <div className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Markbaserad Drift</div>
              </div>
              <div className="flex-1 text-center w-full pt-8 md:pt-0">
                 <div className="flex items-center justify-center gap-2 mb-1">
                    <Award size={20} className="text-white/70" />
                    <div className="text-4xl font-black tracking-tight">5.0</div>
                 </div>
                 <div className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Kundbetyg</div>
              </div>
           </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-32 bg-[#020617] text-center border-t border-white/5 relative">
          <div className="container mx-auto px-6 relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase mb-8 tracking-tight">Redo att lyfta er fastighetsvård?</h2>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-12 py-5 bg-white text-black font-mono text-sm font-bold tracking-widest uppercase hover:bg-brand-red hover:text-white transition-all duration-300 shadow-2xl"
              >
                  BOKA OFFERT
              </button>
          </div>
      </section>

    </div>
  );
};

export default AboutPage;