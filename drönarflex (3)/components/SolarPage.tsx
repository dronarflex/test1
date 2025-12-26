import React from 'react';
import { Sun, Zap, TrendingUp, AlertTriangle, ArrowRight, BatteryCharging, Flame, BarChart3, ShieldAlert, Wrench, Plug, ExternalLink, Activity, ScanLine, ThermometerSun } from 'lucide-react';

const SolarPage: React.FC = () => {
  return (
    <div className="bg-brand-black min-h-screen text-white overflow-hidden font-sans">
      
      {/* --- HERO SECTION: FIRESTARTER THEME --- */}
      <div className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden pt-20">
        {/* Background with Heat Map Gradient Overlay */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop" 
             alt="Solar Panels" 
             className="w-full h-full object-cover grayscale brightness-50"
           />
           {/* "Firestarter" Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-tr from-brand-thermal-red-dark/90 via-brand-thermal-600/60 to-brand-thermal-yellow/40 mix-blend-hard-light" />
           <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black" />
           
           {/* Grid overlay */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,100,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,100,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-32 right-10 hidden md:block text-[10px] font-mono text-brand-thermal-500/50 space-y-2 text-right">
            <div>SOLCELLSSTRÄNG_A: OPTIMAL</div>
            <div>IR_DELTA: &lt; 2.1°C</div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            
            <div className="inline-flex items-center gap-2 mb-6 border border-brand-thermal-500/30 bg-brand-thermal-500/10 px-4 py-2 rounded-full backdrop-blur-md">
                <Sun className="w-4 h-4 text-brand-thermal-400" />
                <span className="text-brand-thermal-400 font-mono text-xs font-bold tracking-widest uppercase">
                  Solcellsoptimering
                </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-thermal-yellow via-brand-thermal-500 to-brand-thermal-red mb-8 leading-[0.9] drop-shadow-2xl uppercase">
              MAXIMERA<br/>ER ENERGI
            </h1>
            
            <p className="text-xl text-white/80 font-light leading-relaxed max-w-2xl mx-auto mb-12 border-l border-brand-thermal-500/30 pl-6">
              Smutsiga paneler tappar upp till 30% effekt. Osynliga hotspots kan starta bränder. Vi optimerar er anläggning från luften.
            </p>

             <div className="flex flex-col sm:flex-row justify-center gap-5">
                 <button className="px-8 py-4 bg-gradient-to-r from-brand-thermal-600 to-brand-thermal-red-dark text-white font-mono text-xs font-bold tracking-widest hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-thermal-900/50 border border-white/10">
                    BOKA OFFERT
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- HOTSPOT VISUALIZATION --- */}
      <section className="py-24 bg-[#050201] border-y border-brand-thermal-900/20 relative overflow-hidden">
         {/* Decorative blobs for heat feel */}
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-thermal-red-dark/10 blur-[120px] rounded-full pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-thermal-500/10 blur-[120px] rounded-full pointer-events-none"></div>

         <div className="container mx-auto px-6 relative z-10">
            <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight uppercase">
                    Identifiera <span className="text-brand-thermal-500">Riskerna</span>
                </h2>
                <p className="text-white/60 max-w-2xl text-lg">
                    Våra termiska drönare ser det blotta ögat missar. En enda trasig cell (hotspot) kan sänka hela strängens effekt och utgör en akut brandfara.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1: Hotspots */}
                <div className="group bg-[#0A0A0A] border border-white/10 p-1 hover:border-brand-thermal-500/50 transition-all duration-500">
                    <div className="relative aspect-square overflow-hidden bg-gray-900 mb-6 group-hover:bg-gray-800 transition-colors">
                        {/* Heat Map Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-thermal-900 via-brand-thermal-800 to-brand-thermal-600 opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 mix-blend-screen"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Flame className="w-16 h-16 text-white drop-shadow-[0_0_25px_rgba(255,100,0,0.6)]" strokeWidth={1} />
                        </div>
                        <div className="absolute bottom-4 left-4 font-mono text-[10px] bg-black/50 px-2 py-1 text-brand-thermal-400 border border-brand-thermal-400/30 uppercase">STATUS: KRITISK VÄRME</div>
                    </div>
                    <div className="p-6 pt-0">
                        <h3 className="text-xl font-bold text-white mb-3 uppercase">HOTSPOTS</h3>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Vi lokaliserar överhettade celler som stryper produktionen och kan orsaka ljusbågar och brand.
                        </p>
                    </div>
                </div>

                {/* Card 2: Cleaning */}
                <div className="group bg-[#0A0A0A] border border-white/10 p-1 hover:border-brand-thermal-yellow/50 transition-all duration-500">
                    <div className="relative aspect-square overflow-hidden bg-gray-900 mb-6 group-hover:bg-gray-800 transition-colors">
                         {/* Efficiency Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-thermal-yellow-dark via-brand-thermal-700 to-brand-thermal-500 opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 mix-blend-screen"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <TrendingUp className="w-16 h-16 text-white drop-shadow-[0_0_15px_rgba(255,200,0,0.5)]" strokeWidth={1} />
                        </div>
                        <div className="absolute bottom-4 left-4 font-mono text-[10px] bg-black/50 px-2 py-1 text-brand-thermal-yellow border border-brand-thermal-yellow/30 uppercase">EFFEKTIVITET: +22%</div>
                    </div>
                    <div className="p-6 pt-0">
                        <h3 className="text-xl font-bold text-white mb-3 uppercase">EFFEKTFÖRLUSTER</h3>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Pollen, fågelspillning och damm bildar en hinna som reducerar solinstrålningen. Vi tvättar med ultra-rent vatten.
                        </p>
                    </div>
                </div>

                 {/* Card 3: No Step */}
                <div className="group bg-[#0A0A0A] border border-white/10 p-1 hover:border-brand-thermal-red/50 transition-all duration-500">
                    <div className="relative aspect-square overflow-hidden bg-gray-900 mb-6 group-hover:bg-gray-800 transition-colors">
                        {/* Alert Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-thermal-red-dark via-brand-thermal-red-dark/80 to-brand-thermal-900 opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 mix-blend-screen"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <ShieldAlert className="w-16 h-16 text-white drop-shadow-[0_0_15px_rgba(255,50,50,0.5)]" strokeWidth={1} />
                        </div>
                        <div className="absolute bottom-4 left-4 font-mono text-[10px] bg-black/50 px-2 py-1 text-brand-thermal-red border border-brand-thermal-red/30 uppercase">RISK: MIKROSPRICKOR</div>
                    </div>
                    <div className="p-6 pt-0">
                        <h3 className="text-xl font-bold text-white mb-3 uppercase">INGA FOTTRAMP</h3>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Att gå på paneler skapar mikrosprickor. Vår metod är 100% beröringsfri förutom borsten/vattnet.
                        </p>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* --- ROI REPORT & DATA --- */}
      <section className="py-32 bg-[#020617] relative border-t border-white/5">
          <div className="container mx-auto px-6">
            
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                
                <div className="lg:w-1/2">
                    <div className="inline-block px-3 py-1 mb-6 border border-white/10 bg-white/5">
                        <span className="text-brand-thermal-400 font-mono text-xs font-bold tracking-widest uppercase">
                            Produktionsanalys
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-[0.95] uppercase">
                        RÄKNA HEM <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-thermal-400 to-brand-thermal-red">INVESTERINGEN</span>
                    </h2>
                    <p className="text-lg text-gray-400 mb-12 leading-relaxed border-l border-white/10 pl-6">
                        Att tvätta en större solcellsanläggning betalar sig ofta inom 6-12 månader bara genom den ökade produktionen. Vi levererar kalkylen svart på vitt.
                    </p>
                    
                    <div className="space-y-8">
                        <div className="flex gap-6 group">
                            <div className="w-12 h-12 border border-brand-thermal-500/20 bg-brand-thermal-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-thermal-500 group-hover:text-black transition-colors duration-300">
                                <BarChart3 className="w-5 h-5 text-brand-thermal-500 group-hover:text-black" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-white mb-1 uppercase tracking-wide">Effektrapport</h4>
                                <p className="text-sm text-gray-500">Vi mäter produktionen före och efter åtgärd för att verifiera resultat och ROI.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 group">
                            <div className="w-12 h-12 border border-brand-thermal-red/20 bg-brand-thermal-red/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-thermal-red group-hover:text-black transition-colors duration-300">
                                <AlertTriangle className="w-5 h-5 text-brand-thermal-red group-hover:text-black" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-white mb-1 uppercase tracking-wide">Avvikelsekarta</h4>
                                <p className="text-sm text-gray-500">Geografisk karta över varje panel med exakt positionering av defekter för garantiärenden.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 group">
                            <div className="w-12 h-12 border border-brand-thermal-yellow/20 bg-brand-thermal-yellow/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-thermal-yellow group-hover:text-black transition-colors duration-300">
                                <BatteryCharging className="w-5 h-5 text-brand-thermal-yellow group-hover:text-black" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-white mb-1 uppercase tracking-wide">Livslängdsoptimering</h4>
                                <p className="text-sm text-gray-500">
                                    Renare paneler lever längre. Vi tar bort frätande fågelspillning och lavar som äter på ytskiktet.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 w-full relative mt-12 lg:mt-0">
                    <div className="absolute -right-20 -top-20 w-96 h-96 bg-brand-thermal-500/10 rounded-full blur-[80px] animate-pulse"></div>
                    
                    <div className="relative z-10 bg-[#0A0A0A]/90 backdrop-blur-xl text-white p-8 border border-white/10 shadow-2xl">
                        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4 bg-white/5 -mx-8 -mt-8 px-8 py-4">
                            <div>
                                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">ANLÄGGNING ID</div>
                                <div className="font-mono text-brand-thermal-500 text-sm">SOL-5592-B</div>
                            </div>
                            <div className="flex gap-2">
                                <div className="bg-brand-thermal-500/10 border border-brand-thermal-500/30 text-brand-thermal-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest animate-pulse">
                                    EFFEKT: +18.5%
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex items-end gap-2 h-40 mb-8 border-b border-white/10 pb-4 px-2 bg-black/40 relative">
                             <div className="absolute inset-0 border-l border-white/5"></div>
                             <div className="absolute top-1/2 w-full h-px bg-white/5 border-t border-dashed border-white/10"></div>
                            
                            <div className="w-1/6 bg-white/10 h-[40%] hover:bg-white/20 transition-colors relative group">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/50 opacity-0 group-hover:opacity-100 uppercase">APR</div>
                            </div>
                            <div className="w-1/6 bg-white/10 h-[45%] hover:bg-white/20 transition-colors relative group">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/50 opacity-0 group-hover:opacity-100 uppercase">MAJ</div>
                            </div>
                            <div className="w-1/6 bg-white/10 h-[38%] hover:bg-white/20 transition-colors relative group">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/50 opacity-0 group-hover:opacity-100 uppercase">JUN</div>
                            </div>
                            <div className="w-1/6 bg-gradient-to-t from-brand-thermal-900 to-brand-thermal-500 h-[75%] relative group shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-brand-thermal-500 font-mono bg-black/80 px-1 border border-brand-thermal-500/30 uppercase">TVÄTT</div>
                            </div>
                            <div className="w-1/6 bg-gradient-to-t from-brand-thermal-900 to-brand-thermal-500 h-[82%] relative group">
                                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-brand-thermal-500 opacity-0 group-hover:opacity-100 uppercase">AUG</div>
                            </div>
                            <div className="w-1/6 bg-gradient-to-t from-brand-thermal-900 to-brand-thermal-500 h-[80%] relative group">
                                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-brand-thermal-500 opacity-0 group-hover:opacity-100 uppercase">SEP</div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="group bg-black/50 p-4 border border-white/5 hover:border-brand-thermal-red/30 transition-colors flex items-center justify-between cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <Flame size={18} className="text-brand-thermal-red" />
                                    <div>
                                        <div className="text-sm font-bold text-white group-hover:text-brand-thermal-red transition-colors">Värmeanalys.pdf</div>
                                        <div className="text-[10px] text-white/30 font-mono uppercase">2 KRITISKA FUNNA</div>
                                    </div>
                                </div>
                                <span className="text-xs text-white/40 font-mono">12 MB</span>
                            </div>

                            <div className="group bg-black/50 p-4 border border-white/5 hover:border-brand-success/30 transition-colors flex items-center justify-between cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <TrendingUp size={18} className="text-brand-success" />
                                    <div>
                                        <div className="text-sm font-bold text-white group-hover:text-brand-success transition-colors">Produktionskalkyl.xlsx</div>
                                        <div className="text-[10px] text-white/30 font-mono uppercase">ROI: 8 MÅNADER</div>
                                    </div>
                                </div>
                                <span className="text-xs text-white/40 font-mono">4 MB</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 bg-white text-black font-bold py-3 text-xs tracking-widest uppercase hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                                <ArrowRight size={14} /> Se Rapport
                            </button>
                        </div>
                    </div>

                     <div className="absolute z-0 top-6 -left-6 w-full h-full border border-white/5 bg-[#050505]"></div>
                </div>

            </div>

          </div>
      </section>

      {/* --- LIVE THERMAL FEED --- */}
      <section className="relative w-full bg-[#020617] border-y border-white/10 group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-black/90 to-transparent z-20 flex items-center justify-between px-6 md:px-12 pointer-events-none">
                 <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-brand-thermal-500 rounded-full animate-[pulse_2s_infinite]"></div>
                    <span className="font-mono text-xs text-brand-thermal-500 tracking-widest uppercase font-bold drop-shadow-md">REC • TERMISK REALTIDSSTRÖM</span>
                 </div>
                 <div className="hidden md:flex gap-8 font-mono text-[10px] text-brand-thermal-400/80 tracking-wider">
                    <span className="flex items-center gap-1 uppercase"><ThermometerSun size={10} /> CELL_TEMP: 55.2°C</span>
                    <span className="flex items-center gap-1 uppercase"><Activity size={10} /> DEFEKT_DETEKTERAD</span>
                    <span className="flex items-center gap-1 uppercase"><ScanLine size={10} /> FLYGLÄGE: AUTO</span>
                 </div>
            </div>

            <div className="relative h-[60vh] md:h-[80vh] w-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0 sepia-[0.5] hue-rotate-[-30deg]"
                    poster="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop"
                >
                    <source src="https://videos.pexels.com/video-files/3196024/3196024-hd_1920_1080_25fps.mp4" type="video/mp4" />
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-brand-thermal-900/20 pointer-events-none"></div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 group-hover:opacity-60 transition-opacity duration-500">
                     <div className="w-[300px] h-[200px] border border-brand-thermal-500/30 flex items-center justify-center relative">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-thermal-500"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-thermal-500"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-thermal-500"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-thermal-500"></div>
                        
                        <div className="text-brand-thermal-500 font-mono text-[10px] absolute -top-4 left-0 bg-black/50 px-1 uppercase">MÅL_LÅST</div>
                     </div>
                </div>
            </div>
            
             <div className="absolute bottom-12 left-6 md:left-12 z-20 max-w-lg pointer-events-none">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="bg-brand-thermal-500/20 border border-brand-thermal-500/30 text-brand-thermal-400 px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-widest backdrop-blur-sm">
                        Avvikelsedetektering
                    </div>
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black text-white uppercase mb-4 drop-shadow-2xl tracking-tight leading-none">
                     Djupanalys <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-thermal-500 to-brand-thermal-red">På Cellnivå</span>
                 </h3>
                 <p className="text-sm md:text-base text-white/80 font-light leading-relaxed drop-shadow-lg border-l-2 border-brand-thermal-500 pl-4 bg-black/40 backdrop-blur-sm py-2 pr-2">
                     Vi scannar tusentals paneler på minuter. AI-mjukvaran markerar exakt var effekten försvinner så att Solarflex kan åtgärda problemet.
                 </p>
             </div>
      </section>

    </div>
  );
};

export default SolarPage;