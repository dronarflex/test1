import React, { useState } from 'react';
import { ScanLine, ArrowLeftRight } from 'lucide-react';

const BeforeAfterSection: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="bg-[#020617] py-24 border-t border-white/5 relative overflow-hidden">
       {/* Ambient Light */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-accent-400/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
             <ScanLine className="w-4 h-4 text-brand-accent-400" />
             <span className="font-mono text-xs text-brand-accent-400 uppercase tracking-widest">Visuell Verifiering</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
            Se <span className="text-gray-600">Skillnaden</span>
          </h2>
          <p className="text-lg text-gray-400 font-light">
            Dra i reglaget för att se hur vår kem-behandling återställer ytan utan högtryck.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative group select-none shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 bg-black">
          
          {/* HUD Header for Image */}
          <div className="absolute top-0 left-0 w-full h-8 bg-black/80 border-b border-white/10 z-20 flex items-center justify-between px-4 font-mono text-[10px] text-white/50">
             <span>KAM_01: FASAD_NORR</span>
             <span>ZOOM: 1.0X</span>
          </div>

          {/* Image Container with Aspect Ratio */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden mt-8 md:mt-0">
            
            {/* AFTER Image (Clean - Background) */}
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
              alt="Efter fasadtvätt"
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
            {/* After Label */}
             <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                <div className="bg-black/60 border border-green-500/50 text-green-400 px-3 py-1 text-xs font-mono font-bold rounded-none uppercase tracking-widest backdrop-blur-md">
                   Status: Ren
                </div>
             </div>

            {/* BEFORE Image (Dirty - Foreground, Clipped) */}
            <div 
              className="absolute top-0 left-0 w-full h-full overflow-hidden border-r border-brand-accent-400/50"
              style={{ width: `${sliderPosition}%` }}
            >
              <div 
                className="absolute inset-0 w-full h-full"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.65) sepia(0.3) contrast(1.1) grayscale(0.4)',
                    width: `${100 * (100/sliderPosition)}%` // Compensate to keep image static
                }}
              />
               {/* Before Label */}
               <div className="absolute top-4 left-4 z-10">
                 <div className="bg-black/60 border border-brand-red/50 text-brand-red px-3 py-1 text-xs font-mono font-bold rounded-none uppercase tracking-widest backdrop-blur-md">
                   Fasadtvätt
                </div>
             </div>
            </div>

            {/* Slider Handle Line (Scanner Style) */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-brand-accent-400 cursor-ew-resize z-20 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-black border border-brand-accent-400 flex items-center justify-center shadow-lg">
                <ArrowLeftRight size={14} className="text-brand-accent-400" />
              </div>
            </div>

            {/* Interactive Range Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              aria-label="Jämför före och efter"
            />
          </div>
          
           {/* HUD Footer */}
           <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent-400/50 to-transparent z-20"></div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;