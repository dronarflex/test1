import React, { useState, useEffect } from 'react';
import { Menu, X, Fan, ChevronDown, Waves, CloudRain, Eraser, Sparkles, Droplets, UtilityPole, ShieldCheck, Construction } from 'lucide-react';

interface NavbarProps {
  currentPage?: 'home' | 'about' | 'drones' | 'maintenance' | 'contact';
  onNavigate?: (page: 'home' | 'about' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage = 'home', onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMaintenanceHovered, setIsMaintenanceHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageChange = (page: any, sub?: string) => {
    if (onNavigate) onNavigate(page, sub);
    setIsMobileMenuOpen(false);
    setIsMaintenanceHovered(false);
  };

  const maintenanceServices = [
    { id: 'facade', label: 'Fasadtvätt', icon: <Waves size={14} /> },
    { id: 'roof', label: 'Taktvätt', icon: <CloudRain size={14} /> },
    { id: 'ground', label: 'Marktvätt', icon: <Eraser size={14} /> },
    { id: 'windows', label: 'Fönsterputs', icon: <Sparkles size={14} /> },
    { id: 'algae', label: 'Algbehandling', icon: <Droplets size={14} /> },
    { id: 'gutters', label: 'Hängrännerensning', icon: <UtilityPole size={14} /> },
    { id: 'sealing', label: 'Impregnering', icon: <ShieldCheck size={14} /> },
    { id: 'special', label: 'Specialrengöring', icon: <Construction size={14} /> },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-black/95 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handlePageChange('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="h-10 w-10 bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center group-hover:bg-brand-red group-hover:text-white text-brand-red transition-all duration-300">
             <Fan className="w-5 h-5 animate-[spin_3s_linear_infinite]" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white">
            DRÖNAR<span className="text-brand-red">FLEX</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
           <button
              onClick={() => handlePageChange('drones')}
              className={`text-[10px] font-mono font-bold tracking-[0.2em] hover:text-brand-red transition-colors uppercase ${currentPage === 'drones' ? 'text-brand-red' : 'text-white/70'}`}
          >
            DRÖNARTVÄTT
          </button>

          {/* Underhåll Dropdown Anchor */}
          <div 
            className="relative h-full flex items-center"
            onMouseEnter={() => setIsMaintenanceHovered(true)}
            onMouseLeave={() => setIsMaintenanceHovered(false)}
          >
            <button
                onClick={() => handlePageChange('maintenance')}
                className={`text-[10px] font-mono font-bold tracking-[0.2em] hover:text-brand-red transition-colors uppercase flex items-center gap-1.5 ${currentPage === 'maintenance' ? 'text-brand-red' : 'text-white/70'}`}
            >
              TJÄNSTER
              <ChevronDown size={12} className={`transition-transform duration-300 ${isMaintenanceHovered ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-300 ${isMaintenanceHovered ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                <div className="bg-brand-gray border border-white/10 shadow-2xl p-4 min-w-[480px] grid grid-cols-2 gap-2 tech-grid">
                    {maintenanceServices.map((service) => (
                        <button
                            key={service.id}
                            onClick={() => handlePageChange('maintenance', service.id)}
                            className="flex items-center gap-3 p-3 text-left hover:bg-brand-red/10 border border-transparent hover:border-brand-red/20 transition-all group"
                        >
                            <div className="text-brand-red group-hover:scale-110 transition-transform">{service.icon}</div>
                            <span className="text-[10px] font-mono font-bold text-white/70 group-hover:text-white uppercase tracking-wider">{service.label}</span>
                        </button>
                    ))}
                    <div className="col-span-2 mt-2 pt-2 border-t border-white/5">
                        <button 
                            onClick={() => handlePageChange('maintenance')}
                            className="w-full text-center text-[9px] font-mono text-white/30 hover:text-brand-red uppercase tracking-[0.3em] py-1"
                        >
                            Visa alla tjänster
                        </button>
                    </div>
                </div>
            </div>
          </div>

          <button
              onClick={() => handlePageChange('about')}
              className={`text-[10px] font-mono font-bold tracking-[0.2em] hover:text-brand-red transition-colors uppercase ${currentPage === 'about' ? 'text-brand-red' : 'text-white/70'}`}
          >
            OM OSS
          </button>
          
          <button 
            onClick={() => handlePageChange('contact')}
            className={`px-5 py-2 border font-mono text-[10px] font-bold tracking-widest transition-all duration-300 ${currentPage === 'contact' ? 'bg-brand-red border-brand-red text-white' : 'border-white/20 hover:bg-brand-red hover:border-brand-red text-white'}`}
          >
            BOKA OFFERT
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-brand-black/98 backdrop-blur-xl border-t border-white/10 p-8 flex flex-col gap-6 animate-fade-in shadow-2xl h-screen overflow-y-auto pb-32">
            <button
                onClick={() => handlePageChange('drones')}
                className={`text-2xl font-mono font-black tracking-widest uppercase text-left ${currentPage === 'drones' ? 'text-brand-red' : 'text-white'}`}
            >
                DRÖNARTVÄTT
            </button>

            {/* Mobile Maintenance Section */}
            <div className="space-y-4">
                <button
                    onClick={() => handlePageChange('maintenance')}
                    className={`text-2xl font-mono font-black tracking-widest uppercase text-left ${currentPage === 'maintenance' ? 'text-brand-red' : 'text-white'}`}
                >
                    TJÄNSTER
                </button>
                <div className="grid grid-cols-1 gap-2 pl-4 border-l border-brand-red/30">
                    {maintenanceServices.map(s => (
                        <button 
                            key={s.id}
                            onClick={() => handlePageChange('maintenance', s.id)}
                            className="text-sm font-mono text-white/50 hover:text-brand-red text-left uppercase py-1"
                        >
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={() => handlePageChange('about')}
                className={`text-2xl font-mono font-black tracking-widest uppercase text-left ${currentPage === 'about' ? 'text-brand-red' : 'text-white'}`}
            >
                OM OSS
            </button>

           <button 
            onClick={() => handlePageChange('contact')}
            className={`text-2xl font-mono font-black tracking-widest uppercase text-left ${currentPage === 'contact' ? 'text-brand-red' : 'text-white'}`}
          >
            BOKA OFFERT
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;