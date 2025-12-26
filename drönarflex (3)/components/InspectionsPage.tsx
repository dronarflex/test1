import React from 'react';
import { ThermometerSun, FileText, Hammer, Search, ArrowRight, Zap, Droplets, Activity, FileCheck, TrendingDown, Sun, ShieldAlert, ScanLine } from 'lucide-react';

const InspectionsPage: React.FC = () => {
  return (
    <div className="bg-brand-black min-h-screen text-white overflow-hidden font-sans selection:bg-brand-red selection:text-white">
      
      {/* --- HERO SECTION: UNIFIED DIAGNOSTICS --- */}
      <div className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden pt-24">
        {/* Background with Dual-Tone Gradient */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
             alt="Diagnostics Background" 
             className="w-full h-full object-cover grayscale brightness-[0.3]"
           />
           {/* Sophisticated Thermal-Industrial Gradient */}
           <div className="absolute inset-0 bg-gradient-to-tr from-brand-thermal-purple/40 via-brand-thermal-red-dark/40 to-brand-thermal-500/20 mix-blend-color-dodge" />
           <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black" />
           
           {/* Tech Grid */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(240,78,48,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(240,78,48,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 border border-brand-red/30 bg-brand-red/10 px-4 py-2 backdrop-blur-md">
                <ScanLine className="w-4 h-4 text-brand-red" />
                <span className="text-brand-red font-mono text-xs font-bold tracking-widest uppercase">
                  Flygdiagnostik & Analys
                </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9] uppercase">
              AVANCERAD <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-thermal-500">DIAGNOSTIK</span>
            </h1>
            
            <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto mb-12">
              Vi ser det ögat missar. Från dolda värmeläckage i fasaden till kritiska hotspots i solcellsparker. 
              Drönarteknik ger er datan ni behöver för smartare underhåll.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="#thermal" className="px-8 py-4 bg-white text-black font-mono text-xs font-bold tracking-widest hover:bg-brand-red hover:text-white transition-all duration-300 uppercase">
                    Värmeanalys
                </a>
                <a href="#solar" className="px-8 py-4 border border-white/20 text-white font-mono text-xs font-bold tracking-widest hover:bg-white/5 transition-all duration-300 uppercase">
                    Solcellsoptimering
                </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- SECTION 1: THERMAL ANALYSIS (VÄRMEANALYS) --- */}
      <section id="thermal" className="py-32 relative border-t border-white/5 tech-grid">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-4">
                        <ThermometerSun className="text-brand-red" size={20} />
                        <span className="text-brand-red font-mono text-xs font-bold tracking-widest uppercase">Termografisk Analys</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight uppercase">IDENTIFIERA <br/> <span className="text-white/40">ENERGILÄCKAGE</span></h2>
                    <p className="text-lg text-white/60 font-light mb-8 leading-relaxed">
                        Varje grad räknas. Med våra högupplösta värmekameror scannar vi hela fastighetens skal för att lokalisera köldbryggor, fuktskador och bristfällig isolering.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="p-6 bg-white/[0.02] border border-white/5 group hover:border-brand-red/30 transition-all">
                            <Zap className="text-brand-red mb-4" size={24} />
                            <h4 className="font-bold text-white mb-2 uppercase text-sm tracking-wide">Energiförlust</h4>
                            <p className="text-xs text-white/40 leading-relaxed">Hitta exakt var värmen smiter ut och sänk era driftskostnader.</p>
                        </div>
                        <div className="p-6 bg-white/[0.02] border border-white/5 group hover:border-brand-red/30 transition-all">
                            <Droplets className="text-brand-red mb-4" size={24} />
                            <h4 className="font-bold text-white mb-2 uppercase text-sm tracking-wide">Fuktskador</h4>
                            <p className="text-xs text-white/40 leading-relaxed">Detektera vattenläckor under ytskiktet innan de orsakar mögel.</p>
                        </div>
                    </div>
                </div>
                <div className="order-1 lg:order-2 relative aspect-[4/3] bg-brand-gray border border-white/10 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                      className="w-full h-full object-cover grayscale opacity-40" 
                      alt="Thermal Scan"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-thermal-purple/60 via-brand-thermal-red-dark/40 to-transparent mix-blend-screen"></div>
                    {/* Reticle UI */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-brand-red/30 rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-brand-red animate-ping"></div>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 font-mono text-[9px] text-brand-red bg-black/50 px-2 py-0.5 border border-brand-red/20">VÄRMEDETEKTERING: AKTIV</div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* --- SECTION 2: SOLAR OPTIMIZATION (SOLCELLER & EL) --- */}
      <section id="solar" className="py-32 relative bg-[#050505] border-y border-white/5">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-[4/3] bg-brand-gray border border-white/10 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop" 
                      className="w-full h-full object-cover grayscale opacity-40" 
                      alt="Solar Scan"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-thermal-900/60 via-brand-thermal-red-dark/40 to-transparent mix-blend-screen"></div>
                    <div className="absolute top-8 left-8 flex flex-col gap-2">
                        <div className="bg-brand-thermal-500/10 border border-brand-thermal-500/30 text-brand-thermal-400 px-2 py-1 font-mono text-[10px] uppercase">Värmeavvikelse detekterad</div>
                        <div className="bg-white/5 border border-white/10 text-white/50 px-2 py-1 font-mono text-[10px] uppercase">Verkningsgrad: 82%</div>
                    </div>
                </div>
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <Sun className="text-brand-thermal-500" size={20} />
                        <span className="text-brand-thermal-500 font-mono text-xs font-bold tracking-widest uppercase">Solcellsoptimering</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight uppercase">MAXIMERA <br/> <span className="text-white/40">PRODUKTIONEN</span></h2>
                    <p className="text-lg text-white/60 font-light mb-8 leading-relaxed">
                        En smutsig panel eller en trasig cell kan sänka hela er anläggnings effekt. Vi identifierar defekter på cellnivå och ser till att ni får ut maximalt av er investering.
                    </p>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-start p-4 border border-white/5 bg-white/[0.01] hover:border-brand-thermal-500/30 transition-all">
                             <ShieldAlert className="text-brand-thermal-500 flex-shrink-0" size={20} />
                             <div>
                                 <h4 className="font-bold text-white text-sm uppercase">Hotspot-Detektering</h4>
                                 <p className="text-xs text-white/40 leading-relaxed">Hitta överhettade celler som utgör brandfara och sänker effekten.</p>
                             </div>
                        </div>
                        <div className="flex gap-4 items-start p-4 border border-white/5 bg-white/[0.01] hover:border-brand-thermal-500/30 transition-all">
                             <Activity className="text-brand-thermal-500 flex-shrink-0" size={20} />
                             <div>
                                 <h4 className="font-bold text-white text-sm uppercase">Verkningsgradsanalys</h4>
                                 <p className="text-xs text-white/40 leading-relaxed">Statistik på produktionstapp pga smuts, lavar eller tekniska fel.</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* --- SECTION 3: THE DELIVERABLE (UNIFIED) --- */}
      <section className="py-32 bg-brand-black relative tech-grid">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-16">
                 <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
                    DATA DU KAN <span className="text-brand-red">AGERA PÅ</span>
                </h2>
                <p className="text-white/40 text-lg font-light leading-relaxed">
                    Vi lämnar er inte med en mapp full av bilder. Ni får ett digitalt beslutsunderlag.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 bg-brand-gray/50 border border-white/10 group hover:border-brand-red/50 transition-all">
                    <FileText className="text-brand-red mb-6" size={32} />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase">Teknisk Rapport</h3>
                    <p className="text-sm text-white/50 leading-relaxed">Färgkodade 3D-modeller och termografiska data som visar exakt status på fastigheten.</p>
                </div>
                <div className="p-8 bg-brand-gray/50 border border-white/10 group hover:border-brand-red/50 transition-all">
                    <Hammer className="text-brand-red mb-6" size={32} />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase">Åtgärdsplan</h3>
                    <p className="text-sm text-white/50 leading-relaxed">En prioriterad lista på reparationer baserat på allvarlighetsgrad och ROI.</p>
                </div>
                <div className="p-8 bg-brand-gray/50 border border-white/10 group hover:border-brand-red/50 transition-all">
                    <FileCheck className="text-brand-red mb-6" size={32} />
                    <h3 className="text-xl font-bold text-white mb-4 uppercase">Verifierad Data</h3>
                    <p className="text-sm text-white/50 leading-relaxed">Beslutsunderlag som är giltiga som garantiunderlag mot leverantörer och försäkringsbolag.</p>
                </div>
            </div>

            <div className="mt-20 flex justify-center">
                 <button className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl">
                    BOKA OFFERT
                    <ArrowRight size={18} />
                </button>
            </div>
          </div>
      </section>

    </div>
  );
};

export default InspectionsPage;