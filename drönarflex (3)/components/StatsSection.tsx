import React from 'react';
import { SectionId } from '../types';
import { Shield, AlertTriangle } from 'lucide-react';

const StatsSection: React.FC = () => {
  return (
    <section id={SectionId.SAFETY} className="relative py-32 bg-black text-white overflow-hidden border-t border-white/5">
        
        {/* Background Grids */}
        <div className="absolute right-0 top-0 w-1/3 h-full border-l border-white/5 bg-white/[0.02]"></div>

        <div className="container mx-auto px-6 relative z-10">
            {/* Vertical Stack Layout */}
            <div className="flex flex-col gap-16">
                
                {/* Text Content */}
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-mono font-bold mb-6 uppercase tracking-widest">
                        <AlertTriangle size={12} />
                        Nollvision Säkerhet
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-none uppercase">
                        SÄKERHET <br />
                        ÄR INTE ETT <span className="text-brand-red">VAL</span>
                    </h2>
                    <p className="text-gray-400 text-xl mb-12 leading-relaxed font-light max-w-2xl border-l-2 border-brand-red pl-6">
                        Varje år skadas fasadarbetare i fallolyckor. Vi anser att det är oacceptabelt. Vi följer ISO 21384-3 och är godkända av Transportstyrelsen och EASA. Vårt system håller människan på marken.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8 max-w-3xl">
                        <div>
                            <div className="text-5xl font-black text-white mb-2">100%</div>
                            <div className="font-mono text-xs uppercase tracking-widest text-brand-red">Markbaserat Arbete</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black text-white mb-2">0</div>
                            <div className="font-mono text-xs uppercase tracking-widest text-brand-red">Olyckor</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black text-white mb-2">ISO</div>
                            <div className="font-mono text-xs uppercase tracking-widest text-brand-red">21384-3 Standard</div>
                        </div>
                    </div>
                </div>
                
                {/* Image Content - Monitor Style */}
                <div className="relative w-full group mt-8">
                    {/* The "Monitor" Frame */}
                    <div className="relative border border-white/20 bg-brand-gray p-2">
                        
                        {/* Corner Brackets */}
                        <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-brand-red"></div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-brand-red"></div>
                        <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-brand-red"></div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-brand-red"></div>

                        <div className="aspect-video md:aspect-[21/9] bg-black relative overflow-hidden">
                            <img 
                                src="https://i.postimg.cc/BQ9jX9mv/Gemini-Generated-Image-cslau2cslau2csla.png" 
                                alt="DJI Matrice Drone" 
                                className="object-cover w-full h-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
                            />
                            
                            {/* Overlay Scanlines */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_2px,rgba(0,0,0,0.5)_2px)] bg-[size:100%_4px] pointer-events-none"></div>
                            
                            {/* HUD Center */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <Shield className="w-24 h-24 text-brand-red/50 animate-pulse" strokeWidth={0.5} />
                            </div>

                            {/* Technical Crosshairs */}
                            <div className="absolute top-8 left-8 w-4 h-4 border-l border-t border-white/50"></div>
                            <div className="absolute top-8 right-8 w-4 h-4 border-r border-t border-white/50"></div>
                            <div className="absolute bottom-8 left-8 w-4 h-4 border-l border-b border-white/50"></div>
                            <div className="absolute bottom-8 right-8 w-4 h-4 border-r border-b border-white/50"></div>
                            
                            <div className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-brand-red opacity-0 group-hover:opacity-100 transition-opacity">TEMPERATURDETEKTERING: AKTIV</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
};

export default StatsSection;