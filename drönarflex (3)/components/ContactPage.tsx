import React from 'react';
import { Mail, Phone, MapPin, ArrowRight, Play } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020205] pt-32 pb-24 text-white overflow-hidden font-sans relative">
      
      {/* --- ANIMATED BACKGROUND LAYERS --- */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        
        {/* CSS for custom slow movement */}
        <style>{`
          @keyframes float-thermal {
            0% { transform: translate(0, 0) scale(1); opacity: 0.3; }
            33% { transform: translate(10%, 10%) scale(1.1); opacity: 0.5; }
            66% { transform: translate(-5%, 5%) scale(0.9); opacity: 0.4; }
            100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          }
          @keyframes float-hydro {
            0% { transform: translate(0, 0) scale(1); opacity: 0.3; }
            33% { transform: translate(-10%, -5%) scale(1.1); opacity: 0.5; }
            66% { transform: translate(5%, -10%) scale(0.95); opacity: 0.4; }
            100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          }
          .animate-thermal { animation: float-thermal 15s ease-in-out infinite; }
          .animate-hydro { animation: float-hydro 18s ease-in-out infinite; }
        `}</style>

        {/* Base Dark */}
        <div className="absolute inset-0 bg-[#020205]"></div>

        {/* LEFT SIDE: WATER / HYDRO (Behind Form) */}
        <div className="absolute top-[-20%] left-[-20%] w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full bg-gradient-to-br from-blue-900 via-cyan-700 to-teal-900 blur-[120px] animate-hydro mix-blend-screen"></div>
        <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/20 blur-[100px] animate-pulse"></div>

        {/* RIGHT SIDE: THERMAL / HEAT (Behind Video) */}
        <div className="absolute bottom-[-20%] right-[-20%] w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full bg-gradient-to-tl from-red-900 via-orange-700 to-yellow-900 blur-[120px] animate-thermal mix-blend-screen"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-red-500/10 blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>

        {/* Grid Overlay for Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20"></div>
        
        {/* Vignette to focus center */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#020205]/40 to-[#020205]/90"></div>
      </div>

      <div className="relative z-30 container mx-auto px-6 h-full flex flex-col justify-center">
        
        {/* --- MAIN COMPACT LAYOUT --- */}
        <div className="max-w-5xl mx-auto w-full border border-white/10 shadow-2xl bg-black/20 backdrop-blur-md flex flex-col md:flex-row min-h-[600px] overflow-hidden">
            
            {/* LEFT: FORM & CONTACT INFO (Now with Cyan/Blue accents) */}
            <div className="w-full md:w-1/2 p-8 md:p-12 relative flex flex-col justify-between tech-grid bg-black/30 backdrop-blur-sm border-r border-white/5">
                
                <div>
                    <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tighter leading-none text-white drop-shadow-lg">
                        HAR DU ETT PROJEKT? <br/>
                        <span className="text-cyan-400">VI HJÄLPER DIG.</span>
                    </h2>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        
                        {/* Inputs - Underlined Style */}
                        <div className="space-y-6">
                            <div className="group">
                                <input 
                                    type="text" 
                                    placeholder="Ditt Namn / Företag"
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-base focus:outline-none focus:border-cyan-400 transition-colors placeholder-white/40 text-white font-light"
                                />
                            </div>

                             <div className="group">
                                <input 
                                    type="text" 
                                    placeholder="Fastighetsadress"
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-base focus:outline-none focus:border-cyan-400 transition-colors placeholder-white/40 text-white font-light"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <div className="group">
                                    <input 
                                        type="email" 
                                        placeholder="E-postadress"
                                        className="w-full bg-transparent border-b border-white/20 py-3 text-base focus:outline-none focus:border-cyan-400 transition-colors placeholder-white/40 text-white font-light"
                                    />
                                </div>
                                <div className="group">
                                    <input 
                                        type="tel" 
                                        placeholder="Telefonnummer"
                                        className="w-full bg-transparent border-b border-white/20 py-3 text-base focus:outline-none focus:border-cyan-400 transition-colors placeholder-white/40 text-white font-light"
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <textarea 
                                    rows={2}
                                    placeholder="Berätta kort om objektet..."
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-base focus:outline-none focus:border-cyan-400 transition-colors placeholder-white/40 text-white font-light resize-none"
                                ></textarea>
                            </div>
                        </div>

                        {/* Submit Button & Call Link */}
                        <div className="flex flex-col items-start gap-2">
                            <button className="bg-white text-black hover:bg-cyan-400 hover:text-white px-6 py-4 font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-3 w-full md:w-auto justify-center mt-4 mb-4 shadow-lg group">
                                SKICKA FÖRFRÅGAN
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            
                            <a href="tel:0709927013" className="flex items-center gap-2 text-white/50 hover:text-cyan-400 transition-all font-mono text-[10px] uppercase tracking-[0.2em] py-1">
                                <Phone size={14} className="text-cyan-400" />
                                <span>Vill du ringa? 070 992 70 13</span>
                            </a>
                            <a href="mailto:info@dronarflex.se" className="flex items-center gap-2 text-white/50 hover:text-cyan-400 transition-all font-mono text-[10px] uppercase tracking-[0.2em] py-1">
                                <Mail size={14} className="text-cyan-400" />
                                <span>info@dronarflex.se</span>
                            </a>
                        </div>
                    </form>
                </div>

                {/* Integrated Contact Details (Bottom of Left Col) */}
                <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 gap-4">
                     <div className="flex items-start gap-3">
                        <MapPin className="text-cyan-400 w-4 h-4 mt-1" />
                        <span className="text-xs text-white/70 leading-relaxed">
                            <strong className="block text-white uppercase tracking-wider mb-0.5">HQ / GÖTEBORG</strong>
                            Kungsportsavenyn 1, 411 36 Göteborg
                        </span>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <Phone className="text-cyan-400 w-4 h-4" />
                            <span className="text-xs text-white/70 font-mono">070 992 70 13</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="text-cyan-400 w-4 h-4" />
                            <span className="text-xs text-white/70 font-mono">info@dronarflex.se</span>
                        </div>
                     </div>
                </div>

            </div>

            {/* RIGHT: VIDEO SECTION (Now with Red/Heat accents) */}
            <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-full overflow-hidden bg-black/50 group">
                
                {/* Video Element */}
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700 grayscale group-hover:grayscale-0 mix-blend-lighten"
                    poster="https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop"
                >
                    <source src="https://videos.pexels.com/video-files/5240618/5240618-hd_1920_1080_30fps.mp4" type="video/mp4" />
                </video>
                
                {/* Overlay UI on Video */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
                
                {/* Center Play Icon Visual */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                    <Play className="fill-white text-white ml-1 opacity-80" size={20} />
                </div>

                {/* Tech Stats Overlay */}
                <div className="absolute bottom-8 left-8">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1.5 h-1.5 bg-brand-red rounded-full animate-pulse"></div>
                        <span className="font-mono text-[10px] text-brand-red tracking-widest uppercase">Live Sändning</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-0.5">OPERATIVT LÄGE</h3>
                    <p className="font-mono text-[10px] text-white/60">DRONE_ID: DX-404 // ALT: 45M</p>
                </div>
            </div>

        </div>
        
        {/* Footer bottom line */}
        <div className="mt-12 text-center">
            <p className="text-[10px] text-white/20 font-mono uppercase tracking-widest">
            © {new Date().getFullYear()} DRÖNARFLEX AB. ALL SYSTEMS OPERATIONAL.
            </p>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;