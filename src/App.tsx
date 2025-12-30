import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { AIConceptGenerator } from './components/AIConceptGenerator';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { Lock } from 'lucide-react';

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminMode(true);
      } else {
        setIsAdminMode(false);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    window.location.hash = '';
  };

  if (isAdminMode && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center p-4">
        <div className="bg-surface p-8 rounded-xl shadow-2xl border border-white/10 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-white mb-2">Administration</h2>
          <p className="text-gray-400 mb-6">Veuillez vous identifier pour accéder au tableau de bord.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Mot de passe"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
            {loginError && <p className="text-red-500 text-sm">Mot de passe incorrect.</p>}
            
            <button type="submit" className="w-full py-3 bg-primary text-dark font-bold rounded-lg hover:bg-yellow-500 transition-colors">
              Connexion
            </button>
          </form>
          
          <a href="#" className="block mt-6 text-gray-500 text-sm hover:text-white">Retour au site</a>
        </div>
      </div>
    );
  }

  if (isAdminMode && isAuthenticated) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-dark text-gray-100 font-sans selection:bg-primary selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <AIConceptGenerator />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
