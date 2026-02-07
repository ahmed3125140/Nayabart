
import React, { useState, useEffect } from 'react';
import { ViewState, Artwork } from './types';
import { ARTWORKS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import BlogSection from './components/BlogSection';
import ArtCurator from './components/ArtCurator';
import About from './components/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('nayab_admin_mode') === 'true';
  });
  
  const [userArtworks, setUserArtworks] = useState<Artwork[]>(() => {
    const saved = localStorage.getItem('nayab_user_artworks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nayab_user_artworks', JSON.stringify(userArtworks));
  }, [userArtworks]);

  useEffect(() => {
    localStorage.setItem('nayab_admin_mode', isAdmin.toString());
  }, [isAdmin]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const handlePublish = (newArt: Omit<Artwork, 'id' | 'date'>) => {
    const art: Artwork = {
      ...newArt,
      id: `user-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setUserArtworks([art, ...userArtworks]);
    setView('gallery');
  };

  const toggleAdmin = () => {
    const newState = !isAdmin;
    setIsAdmin(newState);
    if (newState) {
      alert("Admin Access Granted. The Forge is open, Nayab.");
    } else {
      alert("Returned to Public View.");
      if (currentView === 'curate') setView('home');
    }
  };

  const combinedArtworks = [...userArtworks, ...ARTWORKS];

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <Hero onExplore={() => setView('gallery')} />
            <Gallery artworks={combinedArtworks} />
            <div className="bg-slate-900/50">
              <BlogSection />
            </div>
            {isAdmin && <ArtCurator onPublish={handlePublish} />}
          </>
        );
      case 'gallery':
        return <Gallery artworks={combinedArtworks} />;
      case 'curate':
        return isAdmin ? <ArtCurator onPublish={handlePublish} /> : <Hero onExplore={() => setView('gallery')} />;
      case 'blog':
        return <BlogSection />;
      case 'about':
        return <About />;
      default:
        return <Hero onExplore={() => setView('gallery')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-500/30 selection:text-white">
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        isAdmin={isAdmin} 
        onLogoClick={toggleAdmin} 
      />
      
      <main className="flex-grow mt-20">
        {renderView()}
      </main>

      <Footer isAdmin={isAdmin} toggleAdmin={toggleAdmin} />
    </div>
  );
};

export default App;
