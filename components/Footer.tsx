
import React from 'react';

interface FooterProps {
  isAdmin: boolean;
  toggleAdmin: () => void;
}

const Footer: React.FC<FooterProps> = ({ isAdmin, toggleAdmin }) => {
  const email = "nayabnaeem2009@gmail.com";

  return (
    <footer className="bg-slate-950 text-slate-500 py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="md:col-span-2">
          <div className="text-3xl font-serif font-bold text-white mb-8 tracking-tighter">
            NAYAB<span className="text-amber-400">✧</span>
          </div>
          <p className="max-w-md mb-12 text-slate-400 leading-relaxed font-light italic">
            "Every stroke is a secret whispered to the universe. Published here for those who listen to the silence."
          </p>
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Inquiries & Visions</span>
            <a 
              href={`mailto:${email}`} 
              className="text-xl font-serif text-white hover:text-amber-400 transition-colors border-b border-white/10 pb-2 inline-block w-fit"
            >
              {email}
            </a>
          </div>
        </div>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Navigation</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest uppercase">
              <li><a href="#" className="hover:text-amber-400 transition-colors">The Exhibition</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">The Forge</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Grimoire</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Studio Journal</a></li>
            </ul>
          </div>
        </div>

        <div className="space-y-8">
           <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Presence</h4>
           <p className="text-xs leading-relaxed font-light">
             Currently operating from the ethereal borders of digital realms. Available for limited bespoke commissions.
           </p>
           <button 
             onClick={() => {
               navigator.clipboard.writeText(email);
               alert('Email copied to clipboard, Nayab is waiting!');
             }}
             className="text-[10px] font-black uppercase tracking-widest text-amber-400 border border-amber-400/30 px-6 py-3 rounded-full hover:bg-amber-400 hover:text-slate-950 transition-all"
           >
             Copy Contact Link
           </button>
           {isAdmin && (
             <div className="mt-4 text-[9px] uppercase tracking-widest text-amber-400 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
               Admin Sanctum Active
             </div>
           )}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase font-black tracking-[0.4em] text-slate-600">
        <p>&copy; 2024 Nayab Art Sanctum. Published with magic.</p>
        <div className="flex gap-12">
          <span className="hover:text-white transition-colors cursor-help">Divine Rights</span>
          <span className="hover:text-white transition-colors cursor-help">Ethereal Privacy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
