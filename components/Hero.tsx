
import React from 'react';

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-6">
        <span className="block text-amber-400 font-bold tracking-[0.3em] uppercase mb-4 animate-pulse">
          Ethereal Publisher & Soul Painter
        </span>
        <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
          Echoes of <br />
          <span className="italic text-amber-200">Nayab's Dreams</span>
        </h1>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-12 leading-relaxed font-light">
          Where ink meets infinity. Explore a realm of digital alchemy, 
          celestial textures, and the published fragments of a creative soul.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto px-12 py-5 bg-white text-slate-950 rounded-full font-bold hover:bg-amber-400 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105"
          >
            Enter Gallery
          </button>
          <button className="w-full sm:w-auto px-12 py-5 border border-white/20 text-white rounded-full font-bold hover:bg-white/10 transition-all backdrop-blur-sm">
            Read The Grimoire
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-px h-24 bg-gradient-to-t from-amber-400 to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
