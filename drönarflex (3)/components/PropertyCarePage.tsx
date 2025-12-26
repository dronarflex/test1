import React from 'react';
import { Droplets, Sparkles, Shield, CloudRain, ArrowRight, CheckCircle2, Waves, Eraser, Umbrella, TrendingUp, ShieldCheck, Timer, Play, ShieldAlert, Leaf } from 'lucide-react';

interface PropertyCarePageProps {
  onNavigate?: (page: 'home' | 'about' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const PropertyCarePage: React.FC<PropertyCarePageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-black min-h-screen text-white overflow-hidden font-sans">
      
      {/* --- HERO SECTION: HYDRO THEME --- */}
      <div className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1558442074-3c19857bc1d5?q=80&w=2070&auto=format&fit=crop" 
             alt="Facade Cleaning" 
             className="w-full h-full object-cover grayscale brightness-50"
           />
           {/* "Hydro" Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-tr from-brand-hydro-900/90 via-brand-accent-600/60 to-brand-hydro-400/40 mix-blend-hard-light" />
           <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black" />
           
           {/* Grid overlay */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            
            <div className="inline-flex items-center gap-2 mb-6 border border-brand-accent-500/30 bg-brand-accent-500/10 px-4 py-2 rounded-full backdrop-blur-md">
                <Droplets className="w-4 h-4 text-brand-accent-400" />
                <span className="text-brand-accent-400 font-mono text-xs font-bold tracking-widest uppercase">
                  SÄKRARE SNABBARE SMARTARE
                </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-accent-400 via-brand-hydro-500 to-brand-hydro-indigo-dark mb-8 leading-[0.9] drop-shadow-2xl uppercase">
              FRAMTIDENS<br/>FASTIGHETSTVÄTT
            </h1>
            
            <p className="text-xl text-white/80 font-light leading-relaxed max-w-3xl mx-auto mb-12">
              Vi rengör fasader, fönster och tak snabbare och säkrare med marknadens mest avancerade drönarteknik. En metod som är skonsam mot byggnaden, men skoningslös mot alger, mossa och smuts.
            </p>

             <div className="flex flex-col sm:flex-row justify-center gap-5">
                 <button 
                    onClick={() => onNavigate?.('contact')}
                    className="px-8 py-4 bg-gradient-to-r from-brand-accent-600 to-brand-hydro-700 text-white font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-hydro-900/50"
                 >
                    BOKA OFFERT
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- SERVICES GRID --- */}
      <section className="py-24 bg-[#050A10] border-t border-brand-accent-900/20 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-hydro-600/10 blur-[120px] rounded-full pointer-events-none"></div>
         <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-accent-500/10 blur-[120px] rounded-full pointer-events-none"></div>

         <div className="container mx-auto px-6 relative z-10">
            <div className="mb-16 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase">
                    Drönare för <span className="text-brand-accent-500">Fastighetsvård</span>
                </h2>
                <p className="text-white/60 max-w-2xl text-lg">
                    Oavsett om det gäller glas, puts, plåt eller betong har vi rätt teknik och kemi för jobbet.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Service 1: Fasadtvätt */}
                <div className="group bg-brand-black border border-white/10 p-8 hover:border-brand-accent-500/50 hover:bg-[#0a111a] transition-all duration-500 rounded-none relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Waves size={100} strokeWidth={1} />
                    </div>
                    <div className="w-14 h-14 rounded-full bg-brand-accent-900/20 flex items-center justify-center mb-6 text-brand-accent-400 group-hover:scale-110 transition-transform">
                        <Eraser className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase leading-tight">Skonsam Fasadtvätt med Softwash</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-3 flex-grow">
                        Vi utför effektiv fasadrengöring med drönare genom metoden Softwash. Genom att använda lågtryck och biologiskt nedbrytbara rengöringsmedel dödar vi algernas rötter på djupet. Det ger ett hållbart resultat utan att skada puts, trä eller tegel.
                    </p>
                    <ul className="text-xs text-white/50 space-y-3 font-mono mt-auto pt-4 border-t border-white/5">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-accent-500 mt-0.5 flex-shrink-0" /> Skonsam mot fasaden – ingen risk för vattenskador.</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-accent-500 mt-0.5 flex-shrink-0" /> Långtidsverkande skydd mot alger, mossa och lav.</li>
                    </ul>
                </div>

                {/* Service 2: Fönsterputs */}
                <div className="group bg-brand-black border border-white/10 p-8 hover:border-brand-hydro-500/50 hover:bg-[#0a111a] transition-all duration-500 rounded-none relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Sparkles size={100} strokeWidth={1} />
                    </div>
                    <div className="w-14 h-14 rounded-full bg-brand-hydro-900/20 flex items-center justify-center mb-6 text-brand-hydro-500 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase leading-tight">Fönsterputsning med Ultra-rent vatten</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-3 flex-grow">
                        Med hjälp av specialanpassade drönare rengör vi glaspartier och fönsterkarmar till perfektion. Tekniken löser upp smuts effektivt och lämnar en yta helt utan ränder eller fläckar. Den perfekta lösningen för svåråtkomliga fönster, glastak och atrium.
                    </p>
                    <ul className="text-xs text-white/50 space-y-3 font-mono mt-auto pt-4 border-t border-white/5">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-500 mt-0.5 flex-shrink-0" /> Helt kemikaliefritt – miljövänligt and effektivt.</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-500 mt-0.5 flex-shrink-0" /> Fläckfritt resultat som håller längre.</li>
                    </ul>
                </div>

                {/* Service 3: Taktvätt */}
                <div className="group bg-brand-black border border-white/10 p-8 hover:border-brand-hydro-teal/50 hover:bg-[#0a111a] transition-all duration-500 rounded-none relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <CloudRain size={100} strokeWidth={1} />
                    </div>
                    <div className="w-14 h-14 rounded-full bg-brand-hydro-teal-dark/20 flex items-center justify-center mb-6 text-brand-hydro-teal group-hover:scale-110 transition-transform">
                        <Umbrella className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase leading-tight">Taktvätt – Förläng takets livslängd</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-3 flex-grow">
                        Vi erbjuder professionell taktvätt med drönare där vi applicerar ett skonsamt men kraftfullt medel mot påväxt. Mossan och smutsen dör direkt och sköljs sedan bort naturligt av regnet. En säker metod som eliminerar behovet av att gå på taket.
                    </p>
                    <ul className="text-xs text-white/50 space-y-3 font-mono mt-auto pt-4 border-t border-white/5">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-teal mt-0.5 flex-shrink-0" /> Förebygger frostsprängning genom att ta bort mossa.</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-teal mt-0.5 flex-shrink-0" /> Säkert och effektivt – ingen mekanisk nötning på takpannorna.</li>
                    </ul>
                </div>

                {/* Service 4: Behandling */}
                <div className="group bg-brand-black border border-white/10 p-8 hover:border-brand-hydro-indigo/50 hover:bg-[#0a111a] transition-all duration-500 rounded-none relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Shield size={100} strokeWidth={1} />
                    </div>
                    <div className="w-14 h-14 rounded-full bg-brand-hydro-indigo/20 flex items-center justify-center mb-6 text-brand-hydro-indigo group-hover:scale-110 transition-transform">
                        <Shield className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase leading-tight">Ytskydd & Impregnering av fastighet</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-3 flex-grow">
                        Efter rengöring kan vi försegla ytan med en osynlig impregnering. Detta skapar en vattenavvisande barriär som gör det svårt för ny smuts och påväxt att få fäste. Det ger fastigheten en självrengörande effekt och skyddar mot väder och vind.
                    </p>
                    <ul className="text-xs text-white/50 space-y-3 font-mono mt-auto pt-4 border-t border-white/5">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-indigo mt-0.5 flex-shrink-0" /> Självrengörande effekt som underlättar framtida underhåll.</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-brand-hydro-indigo mt-0.5 flex-shrink-0" /> UV-skydd som bevarar fasadens färg och material.</li>
                    </ul>
                </div>

            </div>
         </div>
      </section>

      {/* --- NEW SECTION: OPERATIONAL FOOTAGE (VIDEO) --- */}
      <section className="relative w-full bg-[#020617] border-y border-white/10 group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-black/90 to-transparent z-20 flex items-center justify-between px-6 md:px-12 pointer-events-none">
                 <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-brand-thermal-red rounded-full animate-[pulse_2s_infinite]"></div>
                    <span className="font-mono text-xs text-brand-thermal-red tracking-widest uppercase font-bold drop-shadow-md">REC • REALTIDSSTRÖM</span>
                 </div>
                 <div className="hidden md:flex gap-8 font-mono text-[10px] text-brand-accent-400/80 tracking-wider">
                    <span className="flex items-center gap-1 uppercase"><Waves size={10} /> PUMPTRYCK: 8 BAR</span>
                    <span className="flex items-center gap-1 uppercase"><Droplets size={10} /> FLÖDE: 12L/MIN</span>
                    <span className="flex items-center gap-1 uppercase"><TrendingUp size={10} /> HÖJD: 32M</span>
                 </div>
            </div>

            <div className="relative h-[60vh] md:h-[80vh] w-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0"
                    poster="https://images.unsplash.com/photo-1519817914152-22d216bb9170?q=80&w=2500&auto=format&fit=crop"
                >
                    <source src="https://videos.pexels.com/video-files/4444938/4444938-hd_1920_1080_30fps.mp4" type="video/mp4" />
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/60 pointer-events-none"></div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                     <div className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] border border-brand-accent-400/30 rounded-full flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-brand-accent-400/50"></div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-brand-accent-400/50"></div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-brand-accent-400/50"></div>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-brand-accent-400/50"></div>
                     </div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-brand-thermal-red/50 rounded-full"></div>
                </div>
            </div>
            
             <div className="absolute bottom-12 left-6 md:left-12 z-20 max-w-lg pointer-events-none">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="bg-brand-accent-500/20 border border-brand-accent-500/30 text-brand-accent-400 px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-widest backdrop-blur-sm">
                        Softwash-läge Aktivt
                    </div>
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black text-white uppercase mb-4 drop-shadow-2xl tracking-tight leading-none">
                     Kirurgisk Precision <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent-400 to-brand-hydro-500">På Hög Höjd</span>
                 </h3>
                 <p className="text-sm md:text-base text-white/80 font-light leading-relaxed drop-shadow-lg border-l-2 border-brand-accent-500 pl-4 bg-black/40 backdrop-blur-sm py-2 pr-2">
                     Se hur vårt system varsamt avlägsnar beläggningar utan att skada underlaget. 100% kontroll, noll risk för personal.
                 </p>
             </div>
      </section>

      {/* --- TECH DEEP DIVE --- */}
      <section className="py-32 bg-[#020617] relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

          <div className="container mx-auto px-6 relative z-10">
            
            <div className="max-w-4xl mx-auto text-center mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[0.95] uppercase tracking-tight">
                    Varför välja <span className="text-brand-accent-500">drönartvätt</span> för din fastighet?
                </h2>
                 <p className="text-lg text-gray-400 leading-relaxed font-light">
                    Traditionella metoder som skylift och byggställningar är ofta dyra, tidskrävande och medför stora risker. Vår innovativa drönarteknik revolutionerar fastighetsvården genom att erbjuda en säkrare, snabbare och mer kostnadseffektiv lösning för alla typer av byggnader.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 flex flex-col gap-6">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                         <div className="bg-[#0A0A0A] p-10 border border-white/10 flex flex-col justify-between h-full group hover:border-brand-accent-500/50 transition-all duration-300 relative overflow-hidden">
                            <div className="absolute inset-0 bg-brand-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-12 h-12 bg-brand-accent-900/10 border border-brand-accent-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <TrendingUp className="w-5 h-5 text-brand-accent-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide">Kostnadseffektiv fastighetsservice</h3>
                                <p className="text-gray-400 leading-relaxed text-sm mb-3 flex-grow">
                                    Sänk dina underhållskostnader drastiskt. Genom att eliminera dyra hyror för kranar, liftar och ställningar minskar vi totalkostnaden för projektet. Vår snabba etablering innebär att vi kan påbörja arbetet direkt, vilket sparar både tid och pengar för fastighetsägare och bostadrättsföreningar.
                                </p>
                                <ul className="space-y-3 pt-4 border-t border-white/5">
                                    <li className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Inga dolda kostnader för ställningsbygge.</li>
                                    <li className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Snabbare genomförande än traditionella metoder.</li>
                                </ul>
                            </div>
                         </div>

                         <div className="bg-[#0A0A0A] p-10 border border-white/10 flex flex-col justify-between h-full group hover:border-brand-accent-500/50 transition-all duration-300 relative overflow-hidden">
                            <div className="absolute inset-0 bg-brand-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-12 h-12 bg-brand-accent-900/10 border border-brand-accent-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <ShieldCheck className="w-5 h-5 text-brand-accent-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide">Maximal säkerhet vid arbete på hög höjd</h3>
                                <p className="text-gray-400 leading-relaxed text-sm mb-3 flex-grow">
                                    Säkerheten är vår högsta prioritet. Med drönare utförs allt arbete på hög höjd utan att personal behöver lämna marken. Vi eliminerar risken för fallolyckor helt och kan enkelt nå svåra vinklar, glastak och höga torn där det annars vore förenat med livsfara eller tekniska svårigheter att arbeta.
                                </p>
                                <ul className="space-y-3 pt-4 border-t border-white/5">
                                    <li className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Nollvision för fallolyckor – fjärrpiloten står tryggt på marken.</li>
                                    <li className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Åtkomst överallt – vi når ytor som liftar inte klarar av.</li>
                                </ul>
                            </div>
                         </div>
                    </div>

                    <div className="bg-[#0A0A0A] p-10 border border-white/10 flex flex-col md:flex-row items-center gap-8 group hover:border-brand-accent-500/50 transition-all duration-300 relative overflow-hidden">
                         <div className="absolute inset-0 bg-brand-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         <div className="flex-shrink-0 relative z-10">
                             <div className="w-16 h-16 bg-brand-accent-900/10 border border-brand-accent-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Timer className="w-7 h-7 text-brand-accent-400" />
                            </div>
                         </div>
                         <div className="relative z-10 flex-grow">
                            <h3 className="text-2xl font-bold text-white mb-3 uppercase tracking-wide">Skonsam rengöring med kirurgisk precision</h3>
                            <p className="text-gray-400 leading-relaxed text-sm mb-2">
                                Våra drönare applicerar exakt rätt tryck och specialanpassade rengöringsmedel med kirurgisk precision. Till skilllad från tunga maskiner som kan orsaka sättningsskador i marken eller skada fasaden vid kontakt, rör drönaren aldrig byggnaden fysiskt. Det garanterar en skonsam behandling av även de mest känsliga materialen.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                                <div className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Ingen mekanisk nötning på fasad eller tak.</div>
                                <div className="flex items-center gap-3 text-xs font-mono text-white/50"><CheckCircle2 size={14} className="text-brand-accent-500" /> Precisionsteknik som minimerar spill och optimerar resultat.</div>
                            </div>
                         </div>
                    </div>

                </div>

                <div className="lg:col-span-1 bg-gradient-to-b from-brand-hydro-900 to-[#020617] text-white p-10 border border-brand-accent-500/20 flex flex-col justify-between relative overflow-hidden group shadow-2xl shadow-brand-accent-900/20 h-full">
                     <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent-600/10 blur-[80px] rounded-full pointer-events-none animate-pulse"></div>
                     <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-hydro-600/10 blur-[80px] rounded-full pointer-events-none"></div>
                     
                     <div className="relative z-10 flex flex-col h-full">
                        <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center mb-10 text-white/80 bg-white/5 backdrop-blur-sm">
                             <Leaf className="w-5 h-5" />
                        </div>
                        
                        <h3 className="text-3xl font-bold mb-6 leading-tight tracking-tight uppercase">
                            HÅLLBART <br/>
                            <span className="text-brand-accent-400">MILJÖSMART UNDERHÅLL</span>
                        </h3>
                        
                        <p className="text-white/70 leading-relaxed mb-8 font-light border-l border-brand-accent-500/30 pl-4 flex-grow">
                            Välj en miljövänlig metod för din fastighetstvätt. Vår teknik ersätter dieseldrivna liftar med 100% fossilfria och batteridrivna drönare. Genom att kombinera detta med biologiskt nedbrytbara medel minimerar vi klimatavtrycket och erbjuder en hållbar lösning för framtidens fastighetsförvaltning.
                        </p>
                        
                        <ul className="space-y-4 mb-12">
                            <li className="flex items-start gap-3 text-xs font-mono text-brand-accent-400/80 uppercase">
                                <CheckCircle2 size={16} className="text-brand-accent-400 flex-shrink-0" />
                                <span>100% CO2-NEUTRALT ARBETE UNDER SJÄLVA UTFÖRANDET.</span>
                            </li>
                            <li className="flex items-start gap-3 text-xs font-mono text-brand-accent-400/80 uppercase">
                                <CheckCircle2 size={16} className="text-brand-accent-400 flex-shrink-0" />
                                <span>MILJÖVÄNLIGA METODER SOM SKYDDAR BÅDE BYGGNAD OCH NATUR.</span>
                            </li>
                        </ul>
                        
                        <button 
                            onClick={() => onNavigate?.('contact')}
                            className="bg-brand-accent-500 hover:bg-brand-accent-400 text-brand-black py-4 px-6 font-bold text-sm tracking-widest uppercase transition-colors flex items-center justify-center gap-2 w-full relative z-10 group/btn mt-auto"
                        >
                            BOKA OFFERT
                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                     </div>
                </div>

            </div>

          </div>
      </section>

    </div>
  );
};

export default PropertyCarePage;