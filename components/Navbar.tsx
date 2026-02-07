
import React, { useState } from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isAdmin: boolean;
  onLogoClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isAdmin, onLogoClick }) => {
  const [clickCount, setClickCount] = useState(0);

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    if (newCount >= 5) {
      onLogoClick();
      setClickCount(0);
    } else {
      setClickCount(newCount);
      // Reset count after 2 seconds of inactivity
      setTimeout(() => setClickCount(0), 2000);
    }
    if (currentView !== 'home') setView('home');
  };

  const navItems: { label: string; value: ViewState; adminOnly?: boolean }[] = [
    { label: 'Sanctum', value: 'home' },
    { label: 'Exhibition', value: 'gallery' },
    { label: 'Forge (AI)', value: 'curate', adminOnly: true },
    { label: 'Grimoire', value: 'blog' },
    { label: 'The Artist', value: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="text-2xl font-serif font-bold tracking-widest cursor-pointer group flex items-center gap-2"
          onClick={handleLogoClick}
          aria-label="Nayab Home"
        >
          NAYAB<span className={`text-amber-400 ${isAdmin ? 'animate-spin' : 'group-hover:animate-pulse'}`}>✧</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {navItems.filter(item => !item.adminOnly || isAdmin).map((item) => (
            <button
              key={item.value}
              onClick={() => setView(item.value)}
              className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-amber-400 ${
                currentView === item.value ? 'text-amber-400 border-b-2 border-amber-400/50' : 'text-slate-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {isAdmin ? (
          <button 
            onClick={() => setView('curate')}
            className="bg-amber-500 text-slate-950 px-6 py-2 rounded-full text-xs font-bold hover:bg-amber-400 transition-all shadow-[0_0_15px_rgba(251,191,36,0.3)] hover:shadow-[0_0_25px_rgba(251,191,36,0.5)] transform hover:-translate-y-0.5"
          >
            CURATE VISION
          </button>
        ) : (
          <div className="w-[120px] md:block hidden"></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
