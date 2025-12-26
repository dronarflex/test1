import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutPage from './components/AboutPage';
import PropertyCarePage from './components/PropertyCarePage';
import MaintenancePage from './components/MaintenancePage';
import ContactPage from './components/ContactPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'drones' | 'maintenance' | 'contact'>('home');
  const [subPage, setSubPage] = useState<string | null>(null);
  
  const handleNavigate = (page: 'home' | 'about' | 'drones' | 'maintenance' | 'contact', sub?: string) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
    setSubPage(sub || null);
  };

  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
      />
      
      <main>
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'drones' && <PropertyCarePage onNavigate={handleNavigate} />}
        {currentPage === 'maintenance' && <MaintenancePage subPage={subPage} onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>
    </div>
  );
};

export default App;