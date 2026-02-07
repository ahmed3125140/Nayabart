
import React, { useState, useRef } from 'react';
import { generateArtDescription } from '../services/geminiService';
import { Artwork } from '../types';

interface ArtCuratorProps {
  onPublish: (art: Omit<Artwork, 'id' | 'date'>) => void;
}

const ArtCurator: React.FC<ArtCuratorProps> = ({ onPublish }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [curation, setCuration] = useState<{ title: string; description: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setCuration(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCurate = async () => {
    if (!selectedImage) return;
    setLoading(true);
    try {
      const result = await generateArtDescription(selectedImage);
      setCuration(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePublishClick = () => {
    if (selectedImage && curation) {
      onPublish({
        title: curation.title,
        description: curation.description,
        imageUrl: selectedImage,
        category: 'Original'
      });
      // Clear state
      setSelectedImage(null);
      setCuration(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-32">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-serif font-bold mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">The Forge of Visions</h2>
        <p className="text-slate-400 max-w-lg mx-auto font-light leading-relaxed">
          Upload your magic. Let the celestial intelligence breathe life and story into your art before publishing it to your eternal collection.
        </p>
      </div>

      <div className="glass rounded-[2rem] shadow-2xl overflow-hidden border border-white/5 bg-white/5 p-4 md:p-8">
        <div className="md:flex gap-8">
          <div className="md:w-1/2 p-4">
            <div 
              className="relative aspect-square rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-amber-400/50 transition-all bg-slate-950/40 group"
              onClick={() => fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Preview" className="w-full h-full object-cover animate-fade-in" />
              ) : (
                <div className="text-center p-8 group-hover:scale-105 transition-transform">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mx-auto mb-6 shadow-inner">
                    <svg className="w-10 h-10 text-amber-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm font-bold tracking-widest text-slate-300 uppercase">Imprint Your Art</p>
                  <p className="text-xs text-slate-500 mt-2">Magic circles & Light captures</p>
                </div>
              )}
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*"
              />
            </div>
            
            <button
              onClick={handleCurate}
              disabled={!selectedImage || loading}
              className={`w-full mt-8 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl flex items-center justify-center gap-3 ${
                !selectedImage || loading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400 active:scale-95 shadow-amber-500/20'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin"></div>
                  Channelling...
                </>
              ) : (
                <>Manifest Soul</>
              )}
            </button>
          </div>

          <div className="md:w-1/2 p-4 flex flex-col justify-center min-h-[400px]">
            {curation ? (
              <div className="animate-fade-in space-y-8">
                <div>
                  <span className="text-amber-400 text-[10px] font-black tracking-[0.3em] uppercase mb-4 block">Alchemical Reading</span>
                  <h3 className="text-4xl font-serif font-bold text-white mb-4 leading-tight">{curation.title}</h3>
                  <div className="h-0.5 w-16 bg-gradient-to-r from-amber-400 to-transparent mb-8"></div>
                  <p className="text-slate-300 leading-relaxed text-xl font-light italic">
                     &ldquo;{curation.description}&rdquo;
                  </p>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={handlePublishClick}
                    className="flex-1 px-6 py-4 bg-white text-slate-950 text-xs font-black rounded-xl uppercase tracking-widest hover:bg-amber-400 transition-all shadow-lg"
                  >
                    Publish to Gallery
                  </button>
                  <button 
                    onClick={() => { setSelectedImage(null); setCuration(null); }}
                    className="px-6 py-4 border border-white/10 text-white text-xs font-black rounded-xl uppercase tracking-widest hover:bg-white/5 transition-all"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 opacity-20 border-2 border-dashed border-white/5 rounded-2xl">
                <svg className="w-24 h-24 text-white mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
                <p className="text-white font-serif italic text-2xl tracking-wide">The canvas is silent...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtCurator;
