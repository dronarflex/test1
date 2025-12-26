import React from 'react';
import { Quote, FileText, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    text: "Vi sparade nästan 40% av budgeten jämfört med traditionell byggställning. Att vi dessutom slapp störa våra hyresgäster under arbetet var en enorm bonus.",
    name: "Anders Nilsson",
    role: "Fastighetsförvaltare, Vasakronan",
    id: "REF-8821",
    status: "Verifierad"
  },
  {
    text: "Säkerheten går alltid först för oss. Att kunna tvätta våra glastak utan att skicka upp personal på hög höjd gjorde valet av Drönarflex självklar.",
    name: "Maria Lindberg",
    role: "KMA-ansvarig, Skanska",
    id: "REF-9942",
    status: "Verifierad"
  },
  {
    text: "Otroligt imponerad av precisionen. De kom åt vinklar på kyrktornet som vi inte kunnat rengöra på 20 år. Dokumentationen efteråt var i världsklass.",
    name: "Johan Ek",
    role: "Teknisk Chef, Svenska Kyrkan",
    id: "REF-1124",
    status: "Verifierad"
  },
  {
    text: "Snabb etablering och inget krångel. Från beställning till färdigt jobb tog det mindre än en vecka. Resultatet på putsfasaden är över förväntan.",
    name: "Karin Berg",
    role: "Ordförande Brf Utsikten",
    id: "REF-5521",
    status: "Verifierad"
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-[#050505] py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-white/50" />
              <span className="font-mono text-xs text-white/50 uppercase tracking-widest">Kunddatabas</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase">
            Nöjda <span className="text-brand-red">Kunder</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-[#0A0A0A] p-8 border border-white/10 flex flex-col justify-between group hover:border-brand-red/30 transition-all duration-300 relative overflow-hidden">
              
              {/* Background ID */}
              <div className="absolute top-4 right-4 text-[40px] font-black text-white/5 pointer-events-none select-none">
                 0{idx + 1}
              </div>

              <div>
                <Quote className="text-brand-red mb-6" size={24} />
                <p className="text-gray-400 text-lg leading-relaxed font-light mb-8 italic">
                  "{item.text}"
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
                <div>
                  <div className="font-bold text-white text-sm uppercase tracking-wide mb-1">{item.name}</div>
                  <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">{item.role}</div>
                </div>
                
                <div className="text-right">
                    <div className="font-mono text-[10px] text-white/30 mb-1">ID: {item.id}</div>
                    <div className="flex items-center justify-end gap-1 text-[10px] text-brand-success font-mono uppercase">
                        <CheckCircle2 size={10} />
                        {item.status}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;