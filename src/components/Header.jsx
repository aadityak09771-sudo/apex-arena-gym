import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, LogIn, LayoutDashboard } from 'lucide-react';

export default function Header({ user, view, setView, onLogout, onLoginClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      if (view === 'landing') {
        const sections = ['home', 'benefits', 'programs', 'pricing', 'testimonials', 'trainers', 'gallery', 'faq', 'contact'];
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  const handleLinkClick = (id) => {
    setIsMenuOpen(false);
    setView('landing');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleDashboardClick = () => {
    setIsMenuOpen(false);
    setView('dashboard');
  };

  return (
    <>
      <header className={`header ${isScrolled || view === 'dashboard' ? 'header-scrolled' : ''}`}>
        <div className="container nav">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
            <Dumbbell size={28} />
            <span>APEX<span style={{ color: 'var(--color-accent)' }}>ARENA</span></span>
          </a>

          {/* Links change based on whether we are on landing or dashboard */}
          {view === 'landing' ? (
            <ul className="nav-links">
              {['home', 'benefits', 'programs', 'pricing', 'testimonials', 'trainers', 'gallery', 'faq', 'contact'].map((sec) => (
                <li key={sec}>
                  <a
                    href={`#${sec}`}
                    className={`nav-link ${activeSection === sec ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(sec); }}
                    style={{ textTransform: 'capitalize' }}
                  >
                    {sec === 'home' ? 'Home' : sec === 'faq' ? 'FAQ' : sec}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="nav-links">
              <li>
                <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); setView('landing'); }}>
                  Landing Page
                </a>
              </li>
              <li>
                <span className="nav-link active" style={{ cursor: 'default' }}>
                  Member Dashboard
                </span>
              </li>
            </ul>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {user ? (
              <>
                {view === 'landing' ? (
                  <button className="btn btn-outline-accent" onClick={handleDashboardClick} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', gap: '0.25rem' }}>
                    <LayoutDashboard size={16} />
                    <span className="Indian-phone-hide">Dashboard</span>
                  </button>
                ) : (
                  <span className="Indian-phone-hide" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-accent-light)' }}>
                    Hi, {user.name}
                  </span>
                )}
                <button className="btn btn-secondary" onClick={onLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'none' }}>
                  Logout
                </button>
              </>
            ) : (
              <button className="btn btn-outline-accent" onClick={onLoginClick} style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', gap: '0.25rem' }}>
                <LogIn size={16} />
                <span>Login</span>
              </button>
            )}

            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {user && (
            <li>
              <button className="btn btn-primary" onClick={handleDashboardClick} style={{ width: '100%', justifyContent: 'flex-start' }}>
                <LayoutDashboard size={18} /> Member Dashboard
              </button>
            </li>
          )}
          
          {view === 'landing' ? (
            ['home', 'benefits', 'programs', 'pricing', 'testimonials', 'trainers', 'gallery', 'faq', 'contact'].map((sec) => (
              <li key={sec}>
                <a
                  href={`#${sec}`}
                  className="mobile-nav-link"
                  onClick={(e) => { e.preventDefault(); handleLinkClick(sec); }}
                  style={{ textTransform: 'capitalize' }}
                >
                  {sec === 'home' ? 'Home' : sec === 'faq' ? 'FAQ' : sec}
                </a>
              </li>
            ))
          ) : (
            <>
              <li>
                <a href="#home" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setView('landing'); setIsMenuOpen(false); }}>
                  Go to Home Page
                </a>
              </li>
              <li>
                <button className="btn btn-secondary" onClick={() => { onLogout(); setIsMenuOpen(false); }} style={{ width: '100%', justifyContent: 'flex-start', marginTop: '1rem' }}>
                  Logout Account
                </button>
              </li>
            </>
          )}
        </ul>
        {!user && view === 'landing' && (
          <button 
            className="btn btn-primary" 
            onClick={() => { setIsMenuOpen(false); onLoginClick(); }}
            style={{ marginTop: 'auto' }}
          >
            Member Login
          </button>
        )}
      </div>
    </>
  );
}
