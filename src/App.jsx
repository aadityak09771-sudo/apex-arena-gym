import React, { useState, useEffect } from 'react';
import { Dumbbell } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Benefits from './components/Benefits';
import Programs from './components/Programs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Trainers from './components/Trainers';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import StickyCTA from './components/StickyCTA';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import useScrollReveal from './hooks/useScrollReveal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [view, setView] = useState('landing'); // 'landing' or 'dashboard'

  // Load user from localStorage on init and simulate preloader
  useEffect(() => {
    // 1. Check logged in user
    const user = localStorage.getItem('gym_app_currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setView('dashboard');
    }

    // 2. Preloader timer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // Run scroll reveal observer whenever we toggle views or when loading finishes
  useScrollReveal(isLoading ? 'loading' : view);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('gym_app_currentUser');
    setCurrentUser(null);
    setView('landing');
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('gym_app_currentUser', JSON.stringify(updatedUser));
    
    // Also sync in the list of all users
    const users = JSON.parse(localStorage.getItem('gym_app_users') || '[]');
    const updatedUsers = users.map(u => u.name.toLowerCase() === updatedUser.name.toLowerCase() ? updatedUser : u);
    localStorage.setItem('gym_app_users', JSON.stringify(updatedUsers));
  };

  // Preloader UI Screen
  if (isLoading) {
    return (
      <div className="preloader-overlay">
        <Dumbbell size={64} className="preloader-dumbbell" />
        <div className="preloader-text">
          APEX<span>ARENA</span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Header 
        user={currentUser} 
        view={view} 
        setView={setView} 
        onLogout={handleLogout} 
        onLoginClick={() => setIsAuthOpen(true)} 
      />
      
      <main style={{ marginTop: '80px' }}>
        {view === 'dashboard' && currentUser ? (
          <Dashboard 
            user={currentUser} 
            onLogout={handleLogout} 
            onUpdateUser={handleUpdateUser} 
          />
        ) : (
          <>
            <div className="reveal-fade">
              <Hero />
            </div>
            
            <div className="reveal-zoom">
              <TrustBar />
            </div>
            
            <div className="reveal-slide-up">
              <Benefits />
            </div>
            
            <div className="reveal-slide-up">
              <Programs />
            </div>
            
            <div className="reveal-slide-up">
              <Pricing />
            </div>
            
            <div className="reveal-zoom">
              <Testimonials />
            </div>
            
            <div className="reveal-slide-up">
              <Trainers />
            </div>
            
            <div className="reveal-zoom">
              <Gallery />
            </div>
            
            <div className="reveal-slide-up">
              <FAQ />
            </div>
            
            <div className="reveal-slide-up">
              <Contact />
            </div>
          </>
        )}
      </main>

      {view === 'landing' && <StickyCTA />}

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />
    </div>
  );
}
