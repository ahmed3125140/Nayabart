
import React, { useState } from 'react';
import { Artwork } from '../types';

interface GalleryProps {
  artworks: Artwork[];
}

const Gallery: React.FC<GalleryProps> = ({ artworks }) => {
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const downloadWithWatermark = async (art: Artwork) => {
    setDownloadingId(art.id);
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      // Wait for image to load
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = art.imageUrl;
      });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original image
      ctx.drawImage(img, 0, 0);

      // Add Watermark
      const fontSize = Math.max(20, Math.floor(canvas.width / 40));
      ctx.font = `bold ${fontSize}px 'Playfair Display', serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      
      // Shadow for watermark
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      ctx.shadowBlur = 10;
      
      const padding = 20;
      ctx.fillText('Nayab ✧', canvas.width - padding, canvas.height - padding);

      // Trigger download
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Nayab_Art_${art.title.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to gather the ethereal energy for download. Try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      {/* Lightbox Modal */}
      {selectedArt && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 animate-fade-in"
          onClick={() => setSelectedArt(null)}
        >
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl"></div>
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white z-[110]"
            onClick={() => setSelectedArt(null)}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div 
            className="relative max-w-5xl w-full h-full flex flex-col md:flex-row gap-8 items-center justify-center z-[110]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full md:w-2/3 h-[60vh] md:h-full flex items-center justify-center">
              <img 
                src={selectedArt.imageUrl} 
                alt={selectedArt.title} 
                className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
              />
            </div>
            <div className="w-full md:w-1/3 text-white space-y-6">
              <span className="text-amber-400 font-black tracking-[0.3em] uppercase text-[10px]">{selectedArt.category}</span>
              <h3 className="text-5xl font-serif font-bold leading-tight">{selectedArt.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed italic font-light">"{selectedArt.description}"</p>
              <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
                <button 
                  onClick={() => downloadWithWatermark(selectedArt)}
                  disabled={!!downloadingId}
                  className="w-full py-4 bg-white text-slate-950 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-amber-400 transition-all flex items-center justify-center gap-3"
                >
                  {downloadingId === selectedArt.id ? (
                    <div className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin"></div>
                  ) : 'Download Scroll ✧'}
                </button>
                <button 
                  onClick={() => setSelectedArt(null)}
                  className="w-full py-4 border border-white/10 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all"
                >
                  Close Vision
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div>
          <h2 className="text-5xl font-serif font-bold mb-4 text-white">The Exhibition</h2>
          <p className="text-slate-400 max-w-md italic font-light">Fragments of vision, brought to light by Nayab.</p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {['All', 'Celestial', 'Portraits', 'Realms', 'Digital'].map(cat => (
            <button key={cat} className="px-6 py-2 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-slate-950 transition-all whitespace-nowrap bg-white/5">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {artworks.map((art) => (
          <div key={art.id} className="group relative overflow-hidden rounded-3xl bg-slate-800 break-inside-avoid shadow-2xl transition-all duration-700 hover:-translate-y-2 border border-white/5">
            <img 
              src={art.imageUrl} 
              alt={art.title} 
              className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10 text-white">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-amber-400 mb-2">{art.category}</span>
              <h3 className="text-3xl font-serif font-bold mb-3">{art.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed line-clamp-2 italic mb-6">"{art.description}"</p>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <div className="flex gap-3">
                  <button 
                    onClick={() => setSelectedArt(art)}
                    className="text-[10px] font-black uppercase tracking-widest text-white hover:text-amber-400 transition-colors"
                  >
                    Enlarge ✧
                  </button>
                  <button 
                    onClick={() => downloadWithWatermark(art)}
                    disabled={!!downloadingId}
                    className="text-[10px] font-black uppercase tracking-widest text-amber-200 hover:text-white transition-colors"
                  >
                    {downloadingId === art.id ? '...' : 'Download'}
                  </button>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-slate-500">{art.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
