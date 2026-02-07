
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative group">
          <div className="aspect-[4/5] bg-slate-800 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 relative z-10">
            <img src="https://picsum.photos/seed/nayab-ethereal/800/1000" alt="Nayab" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105" />
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-amber-500/20 rounded-full blur-[80px] z-0"></div>
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px] z-0"></div>
          
          <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-8 z-20 shadow-2xl max-w-[240px] border border-white/20">
            <p className="text-sm font-serif italic text-amber-200 mb-4 leading-relaxed">
              &ldquo;Art is the bridge between the seen world and the hidden dream.&rdquo;
            </p>
            <div className="h-px w-12 bg-amber-400"></div>
          </div>
        </div>
        
        <div className="space-y-12">
          <div>
            <span className="text-amber-400 font-black tracking-[0.3em] uppercase text-[10px]">The Dream-Weaver</span>
            <h2 className="text-7xl font-serif font-bold text-white mt-4 drop-shadow-lg">Nayab</h2>
          </div>
          
          <div className="space-y-8 text-slate-400 leading-relaxed text-xl font-light">
            <p>
              In a world of constant motion, Nayab creates pockets of stillness. As an artist and soul-publisher, she explores the delicate textures of the human condition.
            </p>
            <p>
              Every piece in this exhibition is a portal—curated with intention and forged in the fire of creative necessity. Whether digital alchemies or traditional whispers, her work invites the viewer to look beyond the surface.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-12 py-10 border-y border-white/10">
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-2">12+</div>
              <div className="text-[10px] text-amber-400 font-black uppercase tracking-widest">Chronicles</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-2">150+</div>
              <div className="text-[10px] text-amber-400 font-black uppercase tracking-widest">Visions</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-white mb-2">20+</div>
              <div className="text-[10px] text-amber-400 font-black uppercase tracking-widest">Realms</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
             <a href="mailto:nayabnaeem2009@gmail.com" className="px-10 py-4 bg-white text-slate-950 rounded-full text-xs font-black uppercase tracking-widest shadow-xl hover:bg-amber-400 transition-all">Summon Artist</a>
             <button className="px-10 py-4 border border-white/20 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm">The Artist's Way</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
