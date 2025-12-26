import React, { useState } from 'react';
import { 
  Droplets, 
  CloudRain, 
  Waves, 
  Sparkles, 
  ShieldCheck, 
  UtilityPole, 
  Eraser, 
  Construction, 
  ArrowRight, 
  CheckCircle2, 
  Info,
  ChevronRight,
  ShieldAlert,
  Zap,
  Hammer,
  FileCheck,
  ClipboardCheck,
  Timer,
  Search,
  Umbrella,
  ShieldQuestion,
  Target,
  ThermometerSun,
  Maximize,
  AlertCircle,
  Monitor,
  LayoutGrid,
  Wind,
  Leaf,
  Focus,
  ShieldX,
  Camera,
  Eye,
  ArrowDownToLine,
  Layers,
  Activity,
  History,
  Sun,
  Palette,
  Biohazard,
  Factory,
  ScanLine,
  ArrowLeftRight,
  // Added Fan icon import to fix line 281 error
  Fan
} from 'lucide-react';

interface MaintenancePageProps {
  subPage: string | null;
  onNavigate?: (page: any, sub?: string) => void;
}

const services = [
  {
    id: 'facade',
    title: 'Fasadtvätt & Fasadrengöring',
    tagline: 'Professionell Fasadtvätt med Softwash-metoden',
    icon: <Waves className="w-8 h-8" />,
    description: 'En ren fasad är inte bara en estetisk fråga – det är ett av de viktigaste stegen i ett hållbart fastighetsunderhåll. Vi hjälper fastighetsägare, BRF:er och privatpersoner att återställa byggnadens lyster och skydda den mot framtida skador.',
    img: 'https://images.unsplash.com/photo-1558442074-3c19857bc1d5?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Upp till 5x snabbare än traditionella metoder', 'Säkret arbete utan personal på hög höjd', 'Skonsam Softwash-teknik som bevarar fasaden']
  },
  {
    id: 'roof',
    title: 'Taktvätt & Mossbekämpning',
    tagline: 'Slipp mossan och förläng takets livslängd',
    icon: <CloudRain className="w-8 h-8" />,
    description: 'Ett tak som får rätt underhåll håller i generationer. Vi erbjuder en komplett tjänst för taktvätt och algbehandling där vi kombinerar beprövad erfarenhet med marknadens mest skonsamma utrustning.',
    img: 'https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop',
    benefits: ['Förhindrar frostsprängning', 'Miljövänlig mossbekämpning', 'Ökar fastighetens värde']
  },
  {
    id: 'ground',
    title: 'Marktvätt & Stenrengöring',
    tagline: 'Återställ din utemiljö till nyskick',
    icon: <Eraser className="w-8 h-8" />,
    description: 'Dina markstenar, uppfarter och altaner är ansiktet utåt för din fastighet. Vi erbjuder en djupgående marktvätt som inte bara gör ytorna som nya, utan också skapar en tryggare miljö.',
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Tar bort mossa och alger effektivt', 'Skapar halkfria ytor', 'Djupgående rengöring av fogar']
  },
  {
    id: 'windows',
    title: 'Professionell Fönsterputsning',
    tagline: 'Skinande rena fönster med ultrarent vatten',
    icon: <Sparkles className="w-8 h-8" />,
    description: 'Med avjoniserat vatten rengör vi glaspartier och fönsterkarmar till perfektion. Metoden är helt kemikaliefri och lämnar ett fläckfritt resultat även på svåråtkomliga ytor.',
    img: 'https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Helt kemikaliefritt resultat', 'Inga ränder eller fläckar', 'Når svåråtkomliga glaspartier med drönare']
  },
  {
    id: 'algae',
    title: 'Algbehandling & Sanering',
    tagline: 'Långtidsverkande skydd mot ny påväxt',
    icon: <Droplets className="w-8 h-8" />,
    description: 'Vår specialanpassade algbehandling neutraliserar sporer på djupet. Det är den mest effektiva medoden för att hålla fasader och tak fria från grön och svart påväxt under lång tid.',
    img: 'https://images.unsplash.com/photo-1585144155997-513689f2803b?q=80&w=2072&auto=format&fit=crop',
    benefits: ['Neutraliserar rötter och sporer', 'Långvarigt skydd', 'Skonsamt för alla material']
  },
  {
    id: 'gutters',
    title: 'Hängrännerensning',
    tagline: 'Undvik kostsamma fuktskador med fria flöden',
    icon: <UtilityPole className="w-8 h-8" />,
    description: 'Vi ser till att regnvattnet leds bort som det ska. Genom att hålla hängrännor och stuprör fria från löv och skräp skyddar du fastighetens grund och fasad från vattenskador.',
    img: 'https://images.unsplash.com/photo-1621905252507-b354bcadcabc?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Förebygger vattenskador', 'Kameraövervakad rensning', 'Säkert arbete från marken']
  },
  {
    id: 'sealing',
    title: 'Impregnering & Ytskydd',
    tagline: 'Osynlig barriär för ett hållbart ytskydd',
    icon: <ShieldCheck className="w-8 h-8" />,
    description: 'Vi förseglar porösa material som puts, tegel och sten. Impregneringen gör ytan vattenavvisande (hydrofobisk), vilket motverkar smuts och gör framtida underhåll betydligt enklare.',
    img: 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Vattenavvisande skydd', 'Motverkar frostsprängning', 'Bevarar fastighetens utseende']
  },
  {
    id: 'special',
    title: 'Specialrengöring & Sanering',
    tagline: 'Expertlösningar för unika utmaningar',
    icon: <Construction className="w-8 h-8" />,
    description: 'Har du specifika problem som klotter, svåra fläckar eller känsliga kulturbyggnader? Vi anpassar våra metoder för att lösa dina mest utmanande rengöringsbehov.',
    img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Skräddarsydda lösningar', 'Hanterar svåra saneringar', 'Säker åtkomst till oåtkomliga platser']
  }
];

const MaintenancePage: React.FC<MaintenancePageProps> = ({ subPage, onNavigate }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  
  const currentService = services.find(s => s.id === subPage);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  // CUSTOM RENDER FOR FACADE CLEANING (FASADTVÄTT)
  if (currentService && currentService.id === 'facade') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Fasadtvätt & Fasadrengöring</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Professionell <br/> <span className="text-brand-red">Fasadtvätt</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Återställ fastighetens lyster med skonsam Softwash-teknik
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Fasaden är husets ansikte utåt och dess viktigaste skydd mot väder och vind. Smuts, alger och mossa binder fukt som på sikt skadar materialet. Vi använder marknadens mest skonsamma och effektiva rengöringsmetod för att förlänga fasadens livslängd och ge den nytt liv.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Fasadtvätt" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">System: Softwash v3.1 Aktiv</div>
               </div>
            </div>
          </div>

          {/* Varför välja professionell fasadtvätt? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Waves size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Varför är rätt fasadtvätt avgörande?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Många tror att högtryckstvätt är lösningen på en smutsig fasad. Verkligheten är den motsatta: för högt tryck kan trycka in vatten bakom panelen, skada putsen eller rugga upp träytan så att ny smuts får fäste ännu lättare.
                   </p>
                   <p>
                      Vi arbetar uteslutande med metoder som tar bort smutsen kemiskt på djupet utan mekaniskt slitage. Det ger ett resultat som håller betydligt längre eftersom vi dödar sporerna istället för att bara spola bort det synliga på ytan.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ShieldCheck size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Bevarar värdet</h3>
                <p className="text-base text-white/90 font-medium">Regelbundet underhåll av fasaden förlänger målningsintervallen med upp till 50%.</p>
             </div>
          </div>

          {/* Före & Efter Bild - Fasadtvätt */}
          <div className="mb-24">
            <div className="max-w-5xl mx-auto relative group select-none shadow-2xl border border-white/10 bg-black">
                {/* HUD Header */}
                <div className="absolute top-0 left-0 w-full h-8 bg-black/80 border-b border-white/10 z-20 flex items-center justify-between px-4 font-mono text-[10px] text-white/50">
                    <span>VISUELL_JÄMFÖRELSE: FASADRENOVERING</span>
                    <span>SLIDERA: AKTIV</span>
                </div>

                {/* Image Container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden mt-8 md:mt-0">
                    {/* AFTER */}
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                        alt="Efter fasadtvätt"
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                        <div className="bg-black/60 border border-brand-success/50 text-brand-success px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                            Status: Ren
                        </div>
                    </div>

                    {/* BEFORE */}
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
                                filter: 'brightness(0.6) contrast(1.2) sepia(0.2) grayscale(0.3)',
                                width: `${100 * (100/sliderPosition)}%`
                            }}
                        />
                        <div className="absolute top-4 left-4 z-10">
                            <div className="bg-black/60 border border-brand-red/50 text-brand-red px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                                Fasadtvätt
                            </div>
                        </div>
                    </div>

                    {/* Handle */}
                    <div
                        className="absolute top-0 bottom-0 w-0.5 bg-brand-accent-400 cursor-ew-resize z-20 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-black border border-brand-accent-400 flex items-center justify-center shadow-lg">
                            <ArrowLeftRight size={14} className="text-brand-accent-400" />
                        </div>
                    </div>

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
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent-400/50 to-transparent z-20"></div>
            </div>
          </div>

          {/* Teknik-sektion: Varför oss? */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Teknik för <span className="text-brand-red">alla underlag</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Droplets size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Softwash-metoden</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vi använder biologiskt nedbrytbara medel som dödar algsporer på djupet utan behov av skadligt högtryck.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Fan size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Drönaråtkomst</h4>
                  <p className="text-base text-white/80 leading-relaxed">Våra drönare når fasader och vinklar som är omöjliga med lift, vilket minskar både tid och kostnad för ställningar.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ShieldCheck size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Säkerhet utförande</h4>
                  <p className="text-base text-white/80 leading-relaxed">Arbetet sker tryggt från marknivå. Vi eliminerar risken för olyckor på hög höjd helt och hållet.</p>
               </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Vår arbetsprocess</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Besiktning", desc: "Vi analyserar fasadmaterialet och graden av påväxt för optimal kemikalie-mix.", icon: <Search size={18}/> },
                      { step: "02", title: "Applicering", desc: "Fasaden sprayas med Softwash-medel via drönare eller lågtryckssystem.", icon: <Droplets size={18}/> },
                      { step: "03", title: "Verkningstid", desc: "Medlet verkar och dödar alger, lav och mossa ner till rötterna.", icon: <Timer size={18}/> },
                      { step: "04", title: "Slutsköljning", desc: "Vi sköljer av fasaden med lågt tryck för att avlägsna alla restprodukter.", icon: <Waves size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* CTA Section */}
          <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
             <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Ge din fasad ett nytt liv</h3>
             <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister utför en kostnadsfri analys av din fastighet för att hitta rätt lösning.</p>
             <button 
                onClick={() => onNavigate?.('contact')}
                className="w-full sm:w-auto bg-brand-red text-white py-5 px-12 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
             >
                BOKA GRATIS OFFERT
             </button>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR SPECIAL CLEANING (SPECIALRENGÖRING)
  if (currentService && currentService.id === 'special') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Specialrengöring & Sanering</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Special- <br/> <span className="text-brand-red">rengöring</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Expertlösningar för komplexa utmaningar – Vi ser möjligheter där andra ser hinder
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Vissa rengöringsbehov kräver mer än bara vatten och tryck. Vi erbjuder specialisttjänster för de ytor och utmaningar där traditionella metoder går bet. Genom att kombinera kemisk expertis, avancerad teknik och drönarburna system löser vi dina mest komplicerade saneringsbehov på ett säkert och effektivt sätt.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Specialrengöring" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Anpassat läge: Diagnostik Aktiv</div>
               </div>
            </div>
          </div>

          {/* När standardlösningar inte räcker */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Focus size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">När standardlösningar inte räcker till</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Fastigheter utsätts ibland för extrema påfrestningar. Det kan handla om allt från illegalt klotter och aggressiv industrismuts till känsliga kulturhistoriska fasader som kräver extrem varsamhet. Vi har kompetensen att analysera underlaget och välja exakt rätt metod för att återställa ytan utan att orsaka skada.
                   </p>
                   <p>
                      Vår specialrengöring täcker allt från miljöfarliga föroreningar till estetisk återställning på oåtkomliga platser. Vi anpassar kemi, temperatur och tryck efter varje unikt uppdrag.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ShieldAlert size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Expertis</h3>
                <p className="text-base text-white/90 font-medium">Vi sanerar där andra går bet. Ingen yta är för svår eller för känslig för våra metoder.</p>
             </div>
          </div>

          {/* Specialistområden Grid */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Våra <span className="text-brand-red">Specialistområden</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Sun size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Solcellstvätt</h4>
                  <p className="text-base text-white/80 leading-relaxed">Smutsiga paneler kan tappa upp till 30% effekt. Vi tvättar med ultrarent vatten och drönare för maximal utvinning utan repor.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <History size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Kulturbyggnader</h4>
                  <p className="text-base text-white/80 leading-relaxed">Varsam rengöring av historiskt tegel och puts med antikvarisk inställning för att bevara vårt gemensamma kulturarv.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Palette size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Klottersanering</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vi når klotter på höga höjder och broar med drönare, vilket eliminerar behovet av extremt dyra liftar och spärrningar.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Biohazard size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Biologisk sanering</h4>
                  <p className="text-base text-white/80 leading-relaxed">Sanering av frätande fågelträck och annat biologiskt avfall på torn och avsatser där hälsorisken annars är hög.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Factory size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Industrisanering</h4>
                  <p className="text-base text-white/80 leading-relaxed">Borttagning av olja, sot och tunga föroreningar från silor, lager och stora reklamskyltar utan att störa verksamheten.</p>
               </div>
               <div className="p-10 border border-brand-red/20 bg-brand-red/5 group hover:border-brand-red transition-all flex flex-col justify-center text-center">
                  <h4 className="text-xl font-bold mb-4 uppercase">Unikt Uppdrag?</h4>
                  <p className="text-base text-white/80 leading-relaxed mb-6">Kontakta oss för en skräddarsydd lösning för dina specifika behov.</p>
                  <button onClick={() => onNavigate?.('contact')} className="text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">Börja här <ArrowRight className="inline ml-1" size={10}/></button>
               </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för specialuppdrag</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Analys", desc: "Vi identifierar typen av förorening och underlagets kondition noggrant.", icon: <Search size={18}/> },
                      { step: "02", title: "Testtvätt", desc: "Vi utför en provyta för att säkerställa att metoden ger önskat resultat.", icon: <Waves size={18}/> },
                      { step: "03", title: "Utförande", desc: "Sanering sker med vald metod (ånga, kemi eller ultrarent vatten).", icon: <Construction size={18}/> },
                      { step: "04", title: "Efterbehandling", desc: "Vi rekommenderar ofta ett anpassat ytskydd för att underlätta framtiden.", icon: <ShieldCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för dina specialuppdrag</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Skräddarsydd kemi", d: "Vi anpassar alltid temperatur och tryck efter varje unikt objekt." },
                    { t: "Total säkerhet", d: "Vi når torn och glaskupoler utan att riskera personalens säkerhet." },
                    { t: "Minimal miljöpåverkan", d: "Miljöanpassade vätskor och metoder som minimerar spill." },
                    { t: "Teknisk spets", d: "Specialmunstycken för exakt applicering på millimetern via drönare." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Har du en unik utmaning?</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister hjälper dig att hitta den optimala saneringslösningen.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR IMPREGNATION (IMPREGNERING & YTSKYDD)
  if (currentService && currentService.id === 'sealing') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Impregnering & Ytskydd</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Långsiktigt <br/> <span className="text-brand-red">Ytskydd</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Framtidssäkra din fastighet med avancerad impregnering
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Att rengöra en fasad eller ett tak är första steget – att skydda ytan är det viktigaste steget för ett hållbart resultat. Med våra avancerade impregneringsmetoder skapar vi en osynlig men extremt kraftfull barriär som håller fukt, smuts och påväxt borta under many år framöver.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Impregnering" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Hydrofobisk Sköld: Aktiv</div>
               </div>
            </div>
          </div>

          {/* Varför är det en lönsam investering? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <ShieldCheck size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Varför är impregnering en lönsam investering?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Porösa material som puts, tegel, betong and natursten fungerar som svampar; de suger åt sig fukt. När en vägg eller ett tak är fuktigt ökar risken för frostsprängningar där vatten som fryser i materialet expanderar och orsakar sprickor.
                   </p>
                   <p>
                      Dessutom leder en fuktig fasad leder bort värme betydligt snabbare än en torr. Genom att hålla fasaden torr med vårt hydrofobiska ytskydd pärlar sig regnvattnet och rinner av, vilket faktiskt kan sänka fastighetens uppvärmningskostnader och bevara dess marknadsvärde.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ThermometerSun size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Energibesparing</h3>
                <p className="text-base text-white/90 font-medium">En torr fasad isolerar bättre. Impregnering är ett klimatsmart val för din plånbok.</p>
             </div>
          </div>

          {/* Teknik Section: Diffusionsöppet & Nanoteknik */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Högteknologiskt skydd som <span className="text-brand-red">"andas"</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Wind size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Diffusionsöppet</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vårt skydd är en envägsgrind. Det stoppar vatten från att tränga in, men tillåter fukt inifrån att passera ut. Det förhindrar mögelbildning.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Eye size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Osynlig Finish</h4>
                  <p className="text-base text-white/80 leading-relaxed">Impregneringen ändrar inte materialets utseende, glans eller färg. Fastigheten ser likadan ut – men fungerar mycket bättre.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Sparkles size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Säkerhetsrengöring</h4>
                  <p className="text-base text-white/80 leading-relaxed">Eftersom smuts inte kan sugas in i materialet sköljs det istället bort naturligt nästa gång det regnar på fasaden.</p>
               </div>
            </div>
          </div>

          {/* Drönarapplicering Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Precisionsapplicering med drönare</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Perfekt täckning</h4>
                  <p className="text-base text-white/70 leading-relaxed">Drönaren håller ett konstant avstånd och tryck, vilket garanterar att varje kvadratcentimeter får exakt rätt mängd skydd utan spill.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Ingen mekanisk påverkan</h4>
                  <p className="text-base text-white/70 leading-relaxed">Vi eliminerar behovet av tunga liftar som riskerar att skada markytor eller störa boende under appliceringsfasen.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Kostnadseffektivt</h4>
                  <p className="text-base text-white/70 leading-relaxed">Vi skyddar stora ytor och höga höjder på en bråkdel av tiden det tar med traditionella metoder, vilket sänker totalkostnaden.</p>
               </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för ett hållbart ytskydd</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Djuprengöring", desc: "Ytan görs helt fri från smuts och påväxt, ofta genom vår Softwash-metod.", icon: <Waves size={18}/> },
                      { step: "02", title: "Torkning", desc: "Vi säkerställer att materialet är torrt för att suga åt sig impregneringen på djupet.", icon: <Timer size={18}/> },
                      { step: "03", title: "Applicering", desc: "Vi sprayar ytan med hög precision via drönare för en jämn och tät barriär.", icon: <Droplets size={18}/> },
                      { step: "04", title: "Härdning", desc: "Skyddet binder kemiskt till underlaget och skapar en permanent, osynlig sköld.", icon: <ShieldCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Fördelar + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Skydd som tål det skandinaviska klimatet</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Extremt vattenavvisande", d: "Regn och smuts pärlar sig och rinner av ytan direkt." },
                    { t: "Stoppar frostsprängning", d: "Genom att hålla materialet torrt elimineras orsaken till sprickor." },
                    { t: "Motverkar utfällningar", d: "Förhindrar fula vita kalkfläckar på tegel och betong." },
                    { t: "Bevarar fastighetsvärdet", d: "Förlänger intervallen mellan kostsamma renoveringar dramatiskt." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Ge din fastighet ett skydd som håller</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister utför en kostnadsfri analys av din fasad för att hitta rätt lösning.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR GUTTER CLEANING (HÄNGRÄNNERENSNING)
  if (currentService && currentService.id === 'gutters') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Hängrännerensning</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Hängränne- <br/> <span className="text-brand-red">rensning</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Skydda fastigheten mot fuktskador – Marknadens säkraste metod
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Fungerande takavvattning är en av de enklaste och billigaste försäkringarna du kan ha för din fastighet. Vi ser till att regnvatten och smältvatten leds bort effektivt, så att du slipper kostsamma skador på fasad, takfot och grund.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Hängrännerensning" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Rännkamera v4.0 Aktiv</div>
               </div>
            </div>
          </div>

          {/* Varför är det avgörande? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Droplets size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Varför är rena hängrännor avgörande?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Hängrännor som är fyllda med löv, mossa och skräp slutar fungera när det behövs som mest. Vid kraftigt regn rinner vattnet istället över kanten, vilket leder till att fasaden ständigt utsätts för fukt. Detta orsakar snabbt rötskador, frostsprängningar och fula missfärgningar.
                   </p>
                   <p>
                      Ännu värre är det om vattnet samlas vid husgrunden. En dålig takavvattning är una vanlig orsak till källaröversvämningar och sättningsskador. Under vinternt kan dessutom stillastående vatten i hängrännorna frysa och orsaka att rännorna tyngs ner, går sönder eller bildar farliga istappar.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ShieldAlert size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Fuktvarning</h3>
                <p className="text-base text-white/90 font-medium">Översvämmade rännor är huvudorsaken till fuktskador i takfot och källare.</p>
             </div>
          </div>

          {/* Kameraövervakad rensning Teknik Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Marknadens säkraste metod: <span className="text-brand-red">Kameraövervakad rensning</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Camera size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Precision med kamerasystem</h4>
                  <p className="text-base text-white/80 leading-relaxed">Våra teleskopiska rör är utrustade med HD-kameror. Det garanterar 100% rent även i dolda vinklar och vid svåra anslutningar.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Maximize size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Extrem räckvidd (20m)</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vi når hängrännor upp till ca 6–7 våningar direkt från marknivå. Vi slipper dyra liftar och ställningar på din tomt.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ShieldCheck size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Säkerhet utan kompromisser</h4>
                  <p className="text-base text-white/80 leading-relaxed">Genom att eliminera arbete på hög höjd minskar vi olycksrisken till noll och minimerar störningar för boende.</p>
               </div>
            </div>
          </div>

          {/* Servar alla fastigheter Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Vi servar alla typer av fastigheter</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Privatvillor</h4>
                  <p className="text-base text-white/70 leading-relaxed">Snabbt, smidigt och helt utan påverkan på din trädgård eller dina rabatter.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Bostadsrättsföreningar</h4>
                  <p className="text-base text-white/70 leading-relaxed">Kostnadseffektivt underhåll av hela bestånd där vi når även de högsta våningarna.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Industri & Lager</h4>
                  <p className="text-base text-white/70 leading-relaxed">Hanterar stora ytor och höga höjder med minimal störning för den dagliga verksamheten.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Drönarinspektion</h4>
                  <p className="text-base text-white/70 leading-relaxed">Vid komplicerade takkonstruktioner kompletterar vi med drönare för fullständig överblick.</p>
               </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för ett säkert vattenflöde</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Kamerainspektion", desc: "Vi för upp kameran för att lokalisera stopp, mossa och skräp i rännorna.", icon: <Search size={18}/> },
                      { step: "02", title: "Vakuumsugning", desc: "Kraftfullt sug avlägsnar löv och slam utan att smutsa ner fasaden.", icon: <Wind size={18}/> },
                      { step: "03", title: "Stuprörskontroll", desc: "Vi säkerställer att det inte finns proppar och att vattnet rinner helt fritt.", icon: <ArrowDownToLine size={18}/> },
                      { step: "04", title: "Slutrapport", desc: "Du får en visuell bekräftelse och bevis på att flödet är återställt.", icon: <FileCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för din hängrännerensning</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Garanterat rent", d: "Tack vare kameran på teleskopet lämnar vi inget skräp kvar." },
                    { t: "Ingen liftkostnad", d: "Vi når upp till 20 meter från marken, vilket sparar tusentals kronor." },
                    { t: "Visuell dokumentation", d: "Vi kan visa bilder på resultatet för din trygghet." },
                    { t: "Effektiv hantering", d: "Snabb etablering gör oss till idealisk partner för förvaltare." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Vänta inte på nästa skyfall</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Se till att dina hängrännor är redo. Vi erbjuder kostnadsfria offerter för alla typer av tak.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR ALGAE TREATMENT (ALGBEHANDLING)
  if (currentService && currentService.id === 'algae') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Algbehandling & Sanering</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Algbehandling <br/> <span className="text-brand-red">& Sanering</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Skydda din fastighet på djupet – Neutraliserar mikroorganismer
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Påväxt av alger, mossa och lav är inte bara ett estetiskt bekymmer – det är ett direkt threat mot din fastighets hälsa. Vi erbjuder en avancerad algbehandling som neutraliserar mikroorganismer på djupet och skapar en skyddande barriär som håller din fastighet ren och frisk under many år.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Algbehandling" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Biocid-läge: Hög effektivitet</div>
               </div>
            </div>
          </div>

          {/* Det osynliga hotet */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <ShieldX size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Det osynliga hotet: Varför behandling krävs</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      I det fuktiga skandinaviska klimatet trivs grönalger, svartmögel och de fruktade rödalgerna. Dessa organismer fungerar som små svampar som binder fukt mot fasaden och taket. Denna instängda fukt är huvudorsaken till frostsprängningar i puts och tegel samt rötskador i träfasader.
                   </p>
                   <p>
                      Många tror att en vanlig tvätt räcker, men utan en riktig algbehandling lämnas osynliga sporer kvar i materialets porer. Dessa sporer växer snabbt till sig igen, vilket gör att påväxten ofta återkommer redan nästa säsong. Vår sanering dödar sporerna vid källan.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ShieldAlert size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Sporbekämpning</h3>
                <p className="text-base text-white/90 font-medium">Vanlig tvätt tar bort ytan. Vår behandling neutraliserar rötterna och sporerna på djupet.</p>
             </div>
          </div>

          {/* Självverkande metod Teknik Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Självverkande metod – <span className="text-brand-red">Låt naturen göra jobbet</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Zap size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Neutraliserar omedelbart</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vid kontakt med vårt biologiskt nedbrytbara medel dör alger, lavar och mögelsporer direkt vid källan.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Wind size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Väderassisterad tvätt</h4>
                  <p className="text-base text-white/80 leading-relaxed">Efter applicering verkar medlet över tid. När påväxten förtvinar spolas den naturligt bort av regn och vind.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ShieldCheck size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Långtidsverkande skydd</h4>
                  <p className="text-base text-white/80 leading-relaxed">Behandlingen tränger djupt ner i porerna och ligger kvar som ett osynligt skydd mot ny påväxt i upp till 4–5 år.</p>
               </div>
            </div>
          </div>

          {/* Bekämpar allt Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Vi bekämpar alla typer av påväxt</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Grönalger</h4>
                  <p className="text-base text-white/70 leading-relaxed">Den vanligaste påväxten som snabbt täcker fasader och ger byggnaden ett tråkigt, smutsigt utseende.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Svartmögel</h4>
                  <p className="text-base text-white/70 leading-relaxed">Visar sig som små prickar och kan orsaka permanenta missfärgningar om det inte behandlas vid källan.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Rödalger</h4>
                  <p className="text-base text-white/70 leading-relaxed">En aggressiv typ av alg som är svår att få bort med enbart vatten, men som dör effektivt av vår kemiska behandling.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Lav & Mossa</h4>
                  <p className="text-base text-white/70 leading-relaxed">Vi neutraliserar rötterna på djupet så att de släpper sitt hårda grepp om takpannor, trä och sten.</p>
               </div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för en långsiktigt ren fastighet</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Analys", desc: "Vi identifierar typen av angrepp för att säkerställa rätt koncentration av medel.", icon: <Search size={18}/> },
                      { step: "02", title: "Applicering", desc: "Djupverkande applicering via drönare eller lågtryck i alla porer och sprickor.", icon: <Droplets size={18}/> },
                      { step: "03", title: "Verkningsfas", desc: "Påväxten dör direkt och försvinner gradvis med hjälp av väder och vind.", icon: <Timer size={18}/> },
                      { step: "04", title: "Uppföljning", desc: "Vi ger råd om framtida underhållsintervaller för att bibehålla toppskicket.", icon: <ClipboardCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för din algsanering</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Förebygger skador", d: "Genom att eliminera fuktbindande påväxt minskar vi risken för röta." },
                    { t: "Hybridmetod", d: "Vi använder drönare för att nå vinklar som är omöjliga med lift." },
                    { t: "Osynligt skydd", d: "Behandlingen ändrar inte ytans färg eller struktur – bara skyddar den." },
                    { t: "Ekonomiskt smart", d: "Betydligt billigare än att sanera skador eller måla om i förtid." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Stoppa påväxten innan den skadar din fastighet</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Låt våra specialister utföra en kostnadsfri analys av dina fasader och tak.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR WINDOW CLEANING (FÖNSTERPUTS)
  if (currentService && currentService.id === 'windows') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Fönsterputsning</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Fönsterputsning <br/> <span className="text-brand-red">& Glasrengöring</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Skinande rent med ultrarent vatten
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Rena fönster gör mer än att bara släppa in ljus – de förvandlar hela fastighetens utseende och skapar en bättre miljö för både boende och arbetande. Vi erbjuder una modern fönsterputsning som kombinerar precisionen i traditionellt hantverk med effektiviteten i ultrarent vatten och innovativ drönarteknik.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Fönsterputsning" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Vattenrenhet: 000 PPM</div>
               </div>
            </div>
          </div>

          {/* Vad är ultrarent vatten? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Droplets size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Vad är ultrarent vatten?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Vi använder oss av ultrarent (avjoniserat) vatten, en medod som revolutionerat branschen. Genom en filtreringsprocess tas alla mineraler och salter bort från vattnet. När detta "hungriga" vatten appliceras på glaset löser det effektivt upp smuts, damm och föroreningar utan behov av tvållösningar eller kemikalier.
                   </p>
                   <p>
                      Eftersom vattnet är helt rent torkar det av sig självt utan att lämna efter sig några ränder, fläckar eller statisk elektricitet – vilket gör att fönstren faktiskt håller sig rena längre.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <Leaf size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">100% Miljövänligt</h3>
                <p className="text-base text-white/90 font-medium">Inga kemikalier. Bara rent vatten som lämnar en kristallklar yta och skyddar naturen.</p>
             </div>
          </div>

          {/* Innovation Section: Drönare + Manuellt */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Innovation på hög höjd: <span className="text-brand-red">Hybridmetoden</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <UtilityPole size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Teleskopsystem</h4>
                  <p className="text-base text-white/80 leading-relaxed">För fönster upp till ca 20 meter använder vi vattenmatade kolfiberstänger som gör att vi kan arbeta säkert från marken.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Wind size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Drönarputs</h4>
                  <p className="text-base text-white/80 leading-relaxed">För riktigt höga höjder och svåråtkomliga glastak sprayar våra drönare ultrarent vatten med kirurgisk precision.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ShieldCheck size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Säkerhet & Smidighet</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vi minimerar störningar för hyresgäster och personal genom att eliminera behovet av tunga liftar och kranar.</p>
               </div>
            </div>
          </div>

          {/* Alla fastighetstyper Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Vi putsar alla typer av glaskomplex</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Kontorsfastigheter</h4>
                  <p className="text-base text-white/70 leading-relaxed">Skinande fasader som stärker företagets image och förbättrar arbetsmiljön.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Bostadsrättsföreningar</h4>
                  <p className="text-base text-white/70 leading-relaxed">Effektiv putsning av trapphus, gemensamma lokaler och lägenhetsfönster för BRF:er.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Glastak & Atrium</h4>
                  <p className="text-base text-white/70 leading-relaxed">Specialistrengöring av svåra ytor där drönaren ofta är den enda lösningen.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Skyltfönster</h4>
                  <p className="text-base text-white/70 leading-relaxed">Maximal transparens för din verksamhet med ränderfri putsning i marknivå.</p>
               </div>
            </div>
          </div>

          {/* Före & Efter Bild - NEW */}
          <div className="mb-24">
            <div className="max-w-5xl mx-auto relative group select-none shadow-2xl border border-white/10 bg-black">
                {/* HUD Header for Image */}
                <div className="absolute top-0 left-0 w-full h-8 bg-black/80 border-b border-white/10 z-20 flex items-center justify-between px-4 font-mono text-[10px] text-white/50">
                    <span>VISUELL_JÄMFÖRELSE: FÖNSTERRENOVERING</span>
                    <span>SLIDERA: AKTIV</span>
                </div>

                {/* Image Container with Aspect Ratio */}
                <div className="relative aspect-[16/9] w-full overflow-hidden mt-8 md:mt-0">
                    {/* AFTER Image (Clean - Background) */}
                    <img
                        src="https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop"
                        alt="Efter fönsterputs"
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    {/* After Label */}
                    <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                        <div className="bg-black/60 border border-brand-success/50 text-brand-success px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                            Status: Kristallklart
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
                                backgroundImage: `url('https://images.unsplash.com/photo-1527335441081-995d110c71f0?q=80&w=2070&auto=format&fit=crop')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'brightness(0.7) contrast(1.1) grayscale(0.5) blur(1px)',
                                width: `${100 * (100/sliderPosition)}%` // Compensate to keep image static
                            }}
                        />
                        {/* Before Label */}
                        <div className="absolute top-4 left-4 z-10">
                            <div className="bg-black/60 border border-brand-thermal-red/50 text-brand-thermal-red px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                                fönsterputs
                            </div>
                        </div>
                    </div>

                    {/* Slider Handle Line */}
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
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent-400/50 to-transparent z-20"></div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för perfekt puts</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Behovsanalys", desc: "Vi avgör om vi ska använda teleskopsystem, drönare eller en hybridlösning.", icon: <Search size={18}/> },
                      { step: "02", title: "Rengöring", desc: "Ultrarent vatten appliceras och smuts borstas eller sprayas bort.", icon: <Sparkles size={18}/> },
                      { step: "03", title: "Självtorkning", desc: "Det avjoniserade vattnet avdunstar och lämnar en kristallklar yta.", icon: <Timer size={18}/> },
                      { step: "04", title: "Kvalitetskontroll", desc: "Vi säkerställer att alla ytor, bleck och karmar är fläckfria.", icon: <ClipboardCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för din fönsterputsning</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Fläckfritt resultat", d: "Ultrarent vatten garanterar ytor helt utan ränder eller rester." },
                    { t: "100% Miljövänligt", d: "Inga kemikalier används, vilket skyddar både byggnaden och miljö." },
                    { t: "Total räckvidd", d: "Med drönare når vi fönster som tidigare varit omöjliga att putsa." },
                    { t: "Rena karmar på köpet", d: "Våra system rengör även karmar och lister för en total fräschör." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Låt ljuset komma in med perfekt putsade fönster</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister hjälper dig med una kostnadsfri offert för din fastighet.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR GROUND CLEANING (MARKTVÄTT)
  if (currentService && currentService.id === 'ground') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Marktvätt & Stenrengöring</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Marktvätt & <br/> <span className="text-brand-red">Stenrengöring</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Återställ din utemiljö – Effektiv sanering av markytor
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Dina markstenar, uppfarter och altaner är ansiktet utåt för din fastighet. Men med tiden drabbas de ofta av alger, mossa, lav och tråkiga oljefläckar. Vi erbjuder en djupgående marktvätt som inte bara gör ytorna som nya, utan också skapar en tryggare och mer välkomnande miljö.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Marktvätt" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute top-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Ytanalysator v2.1 Aktiv</div>
               </div>
            </div>
          </div>

          {/* Varför professionell marktvätt? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <AlertCircle size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Varför professionell marktvätt?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Marksten och trätrall utsätts för hårda prövningar i det svenska klimatet. Mossa och alger ser inte bara tråkigt ut – de gör också ytorna extremt hala och farliga att gå på vid regn. Dessutom kan rötter från ogräs och mossa tränga ner i fogarna och förskjuta markstenar.
                   </p>
                   <p>
                      Genom att anlita oss får du en maskinell rengöring som går betydligt djupare än en vanlig högtryckstvätt, samtidigt som vi skyddar materialets struktur och förebygger framtida sättningsskador.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <AlertCircle size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Halkrisk</h3>
                <p className="text-base text-white/90 font-medium">Alger och mossa gör stenytor livsfarliga när de är blöta. Vi återställer friktionen direkt.</p>
             </div>
          </div>

          {/* Ytrengörare Teknik Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Effektiv rengöring med <span className="text-brand-red">professionell ytrengörare</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Maximize size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Inga ränder eller fläckar</h4>
                  <p className="text-base text-white/80 leading-relaxed">Till skillnad från en handhållen högtryckstvätt ger våra roterande ytrengörare ett helt jämnt resultat utan "sprutränder".</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ThermometerSun size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Varmvatten & Ånga</h4>
                  <p className="text-base text-white/80 leading-relaxed">För tuffa oljefläckar eller djupt sittande smuts använder vi metoder som löser upp föroreningar utan att skada stenen.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Sparkles size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Skonsam altantvätt</h4>
                  <p className="text-base text-white/80 leading-relaxed">Vi anpassar trycket för att undvika att rugga upp träfibrerna på altaner, vilket bevarar träets livslängd och känsla.</p>
               </div>
            </div>
          </div>

          {/* Alla ytor Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Vi rengör alla typer av utomhusytor</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Marksten & Plattor</h4>
                  <p className="text-base text-white/70 leading-relaxed">Fullständig eliminering av lav, mossa och ogräs mellan fogarna för en perfekt finish.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Asfalt & Uppfarter</h4>
                  <p className="text-base text-white/70 leading-relaxed">Sanering av oljespill, tuggummi och ingrodd smuts på industriella och privata ytor.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Trädäck & Altaner</h4>
                  <p className="text-base text-white/70 leading-relaxed">Skonsam djuprengöring som förbereder träet optimalt för efterföljande olja eller lasyr.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Poolområden</h4>
                  <p className="text-base text-white/70 leading-relaxed">Effektiv rengöring som tar bort halkrisk och skapar en fräsch miljö för sommarens bad.</p>
               </div>
            </div>
          </div>

          {/* Före & Efter Bild - NEW */}
          <div className="mb-24">
            <div className="max-w-5xl mx-auto relative group select-none shadow-2xl border border-white/10 bg-black">
                {/* HUD Header for Image */}
                <div className="absolute top-0 left-0 w-full h-8 bg-black/80 border-b border-white/10 z-20 flex items-center justify-between px-4 font-mono text-[10px] text-white/50">
                    <span>VISUELL_JÄMFÖRELSE: MARKRENOVERING</span>
                    <span>SLIDERA: AKTIV</span>
                </div>

                {/* Image Container with Aspect Ratio */}
                <div className="relative aspect-[16/9] w-full overflow-hidden mt-8 md:mt-0">
                    {/* AFTER Image (Clean - Background) */}
                    <img
                        src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"
                        alt="Efter marktvätt"
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    {/* After Label */}
                    <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                        <div className="bg-black/60 border border-brand-success/50 text-brand-success px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                            Status: Som Nytt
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
                                backgroundImage: `url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'brightness(0.5) contrast(1.3) grayscale(0.6) saturate(1.2)',
                                width: `${100 * (100/sliderPosition)}%` // Compensate to keep image static
                            }}
                        />
                        {/* Before Label */}
                        <div className="absolute top-4 left-4 z-10">
                            <div className="bg-black/60 border border-brand-thermal-red/50 text-brand-thermal-red px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                                Status: Mossa/Lav
                            </div>
                        </div>
                    </div>

                    {/* Slider Handle Line */}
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
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent-400/50 to-transparent z-20"></div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Vår arbetsprocess för markytor</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Analys", desc: "Vi identifierar typen av smuts och applicerar vid behov miljövänliga medel.", icon: <Search size={18}/> },
                      { step: "02", title: "Djuprengöring", desc: "Tvätt med professionella ytrengörare som kapslar in stänket.", icon: <Eraser size={18}/> },
                      { step: "03", title: "Sköljning", desc: "Vi avlägsnar allt löst material och ser till att omgivningen är prydlig.", icon: <Droplets size={18}/> },
                      { step: "04", title: "Efterbehandling", desc: "Ny fogsand sopas ner för att stabilisera plattorna och försvåra ogräs.", icon: <Sparkles size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">STEG {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för din marktvätt</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Total sanering", d: "Vi tar effektivt bort alger, mossa, lav och svåra oljefläckar." },
                    { t: "Ökad säkerhet", d: "Vi skapar halkfria gångytor som minskar risken för fallolyckor." },
                    { t: "Bevarar materialet", d: "Skoningslösa mot smuts men skonsamma mot stenens struktur." },
                    { t: "Komplett lösning", d: "Vi erbjuder även fogning och impregnering som tillval." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Återställ dina ytor till nyskick idag</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister hjälper dig att hitta rätt behandling för din uppfart eller altan.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // CUSTOM RENDER FOR ROOF CLEANING
  if (currentService && currentService.id === 'roof') {
    return (
      <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
        <div className="container mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-white/40 uppercase tracking-widest">
            <button onClick={() => onNavigate?.('maintenance')} className="hover:text-brand-red transition-colors">Underhåll</button>
            <ChevronRight size={10} />
            <span className="text-brand-red font-bold uppercase">Taktvätt & Mossbekämpning</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                Taktvätt & <br/> <span className="text-brand-red">Mossbekämpning</span>
              </h1>
              <p className="text-brand-red font-mono text-xs uppercase tracking-widest mb-8 font-bold">
                Förläng takets livslängd med professionell vård
              </p>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-10">
                Ett tak som får rätt underhåll håller i generationer. Vi erbjuder en komplett tjänst för taktvätt och algbehandling där vi kombinerar beprövad erfarenhet med marknadens mest skonsamma utrustning. Genom att anpassa metoden efter just ditt taks förutsättningar säkerställer vi ett resultat som både syns och skyddar.
              </p>
              <button 
                onClick={() => onNavigate?.('contact')}
                className="px-10 py-5 bg-brand-red text-white font-mono text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-xl"
              >
                BOKA OFFERT
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative border border-white/10 overflow-hidden shadow-2xl group">
               <img src={currentService.img} alt="Taktvätt" className="w-full aspect-video object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
               <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-md">Status: Operativ</div>
                  <div className="text-sm font-bold uppercase tracking-tight">System: Mosmatic Pro</div>
               </div>
            </div>
          </div>

          {/* Varför mossbekämpning? */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
             <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <ShieldQuestion size={120} />
                </div>
                <h2 className="text-2xl font-black uppercase mb-6 tracking-tight">Varför är mossbekämpning avgörande?</h2>
                <div className="space-y-6 text-white/80 leading-relaxed font-light text-lg">
                   <p>
                      Mossa, lavar och alger på taket är mer än bara en estetisk fråga. Mossan fungerar som en svamp som suger upp vatten och håller kvar fukt mot takpannorna. När temperaturen sjunker leder detta till frostsprängning, där vatten expanderar i pannans porer och orsakar sprickor.
                   </p>
                   <p>
                      Dessa sprickor blir i sin tur ingångsvägar för fukt som kan skada takstolar och isolering. Genom una professionell rengöring avlägsnar du riskfaktorerna och förlänger takets tekniska livslängd med decennier – en bråkdel av kostnaden för ett tak byte.
                   </p>
                </div>
             </div>
             <div className="bg-brand-red p-12 flex flex-col justify-center shadow-2xl">
                <ShieldAlert size={40} className="mb-6 text-white" />
                <h3 className="text-xl font-black uppercase mb-2">Spara Pengar</h3>
                <p className="text-base text-white/90 font-medium">Att tvätta taket är una bråkdel av kostnaden för att byta ut det helt vid fuktskador.</p>
             </div>
          </div>

          {/* Mosmatic Teknik Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Skonsam rengöring med <span className="text-brand-red">Mosmatic-teknik</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <ShieldCheck size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Säkerhet för taket</h4>
                  <p className="text-base text-white/80 leading-relaxed">Maskinell rengöring som fördelar trycket jämnt. Det innebär ett perfekt resultat utan att skada pannornas ytskikt.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Hammer size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Minskad belastning</h4>
                  <p className="text-base text-white/80 leading-relaxed">Tack vare specialutrustningen behöver vi inte gå på takets alla delar, vilket minimerar risken för knäckta takpannor.</p>
               </div>
               <div className="p-10 border border-white/10 bg-white/[0.02] group hover:border-brand-red/40 transition-all">
                  <Target size={32} className="text-brand-red mb-6" />
                  <h4 className="text-xl font-bold mb-4 uppercase">Precision i kanter</h4>
                  <p className="text-base text-white/80 leading-relaxed">Maskinen rengör ända ner i pannans kanter och falsar där mossan ofta sitter som hårdast och orsakar störst problem.</p>
               </div>
            </div>
          </div>

          {/* Anpassade Metoder Grid */}
          <div className="bg-white/[0.02] border border-white/5 p-12 mb-24 tech-grid">
            <h2 className="text-2xl font-black uppercase mb-10 text-center lg:text-left">Rätt metod efter förutsättningar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Traditionell Taktvätt</h4>
                  <p className="text-base text-white/70 leading-relaxed">Djupgående rengöring med Mosmatic-systemet där vi direkt avlägsnar all synlig påväxt för ett omedelbart resultat.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Kombination med Drönare</h4>
                  <p className="text-base text-white/70 leading-relaxed">På extremt svåråtkomliga platser, branta tak eller där takets skick inte tillåter belastning, använder vi våra specialdrönare för applicering.</p>
               </div>
               <div className="space-y-4">
                  <div className="h-1 w-12 bg-brand-red"></div>
                  <h4 className="font-bold uppercase text-brand-red text-xl">Kemisk Algbehandling</h4>
                  <p className="text-base text-white/70 leading-relaxed">Långtidsverkande skydd som appliceras som avslutning. Det dödar sporerna på djupet och förhindrar återväxt under många år.</p>
               </div>
            </div>
          </div>

          {/* Före & Efter Bild - NEW */}
          <div className="mb-24">
            <div className="max-w-5xl mx-auto relative group select-none shadow-2xl border border-white/10 bg-black">
                {/* HUD Header for Image */}
                <div className="absolute top-0 left-0 w-full h-8 bg-black/80 border-b border-white/10 z-20 flex items-center justify-between px-4 font-mono text-[10px] text-white/50">
                    <span>VISUELL_JÄMFÖRELSE: TAKRENOVERING</span>
                    <span>SLIDERA: AKTIV</span>
                </div>

                {/* Image Container with Aspect Ratio */}
                <div className="relative aspect-[16/9] w-full overflow-hidden mt-8 md:mt-0">
                    {/* AFTER Image (Clean - Background) */}
                    <img
                        src="https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop"
                        alt="Efter taktvätt"
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                    {/* After Label */}
                    <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                        <div className="bg-black/60 border border-brand-success/50 text-brand-success px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                            Status: Sanerat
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
                                backgroundImage: `url('https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'brightness(0.5) contrast(1.4) sepia(0.3) saturate(1.5)',
                                width: `${100 * (100/sliderPosition)}%` // Compensate to keep image static
                            }}
                        />
                        {/* Before Label */}
                        <div className="absolute top-4 left-4 z-10">
                            <div className="bg-black/60 border border-brand-thermal-red/50 text-brand-thermal-red px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                                Status: Kraftig Påväxt
                            </div>
                        </div>
                    </div>

                    {/* Slider Handle Line */}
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
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent-400/50 to-transparent z-20"></div>
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-24">
             <h2 className="text-3xl font-black uppercase mb-12 text-center tracking-tight">Processen för ett hållbart tak</h2>
             <div className="relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden lg:block"></div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                   {[
                      { step: "01", title: "Besiktning", desc: "Vi analyserar takpannornas skick, material och graden av påväxt.", icon: <Search size={18}/> },
                      { step: "02", title: "Rengöring", desc: "Tvätt med Mosmatic-systemet eller anpassat lågtryck.", icon: <Waves size={18}/> },
                      { step: "03", title: "Behandling", desc: "Applicering av algmedel som neutraliserar organismer på djupet.", icon: <Droplets size={18}/> },
                      { step: "04", title: "Efterkontroll", desc: "Säkerställer rensade hängrännor och att taket är i optimalt skick.", icon: <ClipboardCheck size={18}/> }
                   ].map((item, i) => (
                      <div key={i} className="relative z-10 bg-brand-black p-8 border border-white/5 hover:border-brand-red/30 transition-all group">
                         <div className="text-brand-red font-mono text-[10px] mb-4 font-bold uppercase tracking-[0.3em]">FAS {item.step}</div>
                         <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <h4 className="font-bold uppercase mb-3 text-base tracking-widest">{item.title}</h4>
                         <p className="text-base text-white/70 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* Varför oss + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <h2 className="text-3xl font-black uppercase tracking-tight">Därför ska du välja oss för din takvård</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { t: "Eliminerar risk för läckage", d: "Vi stoppar påväxten innan den orsakar fuktskador." },
                    { t: "Skonsamt utförande", d: "Mosmatic skyddar takets struktur utan mekanisk nötning." },
                    { t: "Förlänger livslängden", d: "Underhållen yta kan hålla upp till 30 år längre." },
                    { t: "Hållbara resultat", d: "Vi bekämpar rötter och sporer, inte bara det synliga." }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex items-center gap-2">
                          <CheckCircle2 className="text-brand-red" size={16} />
                          <h4 className="font-bold uppercase text-base tracking-wide">{item.t}</h4>
                       </div>
                       <p className="text-base text-white/60 pl-6 leading-relaxed">{item.d}</p>
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-brand-red/5 border border-brand-red/20 p-12 text-center backdrop-blur-sm">
               <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">Investera i ditt tak innan det är för sent</h3>
               <p className="text-lg text-white/80 mb-8 font-light max-w-sm mx-auto">Våra specialister hjälper dig med una kostnadsfri offert och besiktning av ditt tak.</p>
               <button 
                  onClick={() => onNavigate?.('contact')}
                  className="w-full bg-brand-red text-white py-5 px-8 font-mono font-bold uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-xl"
               >
                  BOKA OFFERT
               </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // DEFAULT RENDER: ALL SERVICES GRID
  return (
    <div className="bg-brand-black min-h-screen pt-32 pb-24 text-white animate-fade-in font-sans">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">Våra <span className="text-brand-red">Tjänster</span></h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            Vi erbjuder ett komplett utbud av underhållstjänster för din fastighet, utförda med högsta precision och modern teknik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => onNavigate?.('maintenance', service.id)}
              className="group bg-brand-gray/30 border border-white/10 p-8 hover:border-brand-red/40 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="text-brand-red mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wide">{service.title}</h3>
              <p className="text-white/60 text-sm mb-6 line-clamp-3">{service.description}</p>
              <div className="flex items-center gap-2 text-brand-red font-mono text-[10px] font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                LÄS MER <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaintenancePage;