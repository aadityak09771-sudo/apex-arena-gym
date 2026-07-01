import React from 'react';
import { Star, MapPin, Clock, ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="rating-badge">
            <div className="stars">
              <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
              <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
              <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
              <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
              <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
            </div>
            <span><strong>4.9/5</strong> (250+ Google Reviews)</span>
          </div>

          <h1 className="hero-title">
            Get Fit in <span className="gradient-text">30 Days</span> — No Judgement, No Contracts.
          </h1>
          
          <p className="hero-desc">
            Transform your body and mind at the local area's most supportive gym. Equip yourself with top-tier strength gear, 1-on-1 personal coaching, and fully air-conditioned clean facilities.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => handleScrollTo('pricing')}>
              Claim Free Trial <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => handleScrollTo('programs')}>
              Explore Programs
            </button>
          </div>

          <div className="hero-meta">
            <div className="meta-item">
              <MapPin size={18} className="meta-icon" />
              <div>
                <strong>Location</strong>
                <span>123 Gym Lane, Sector 5, India</span>
              </div>
            </div>
            <div className="meta-item">
              <Clock size={18} className="meta-icon" />
              <div>
                <strong>Hours Open</strong>
                <span>Mon - Sat: 5:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-media-wrapper">
          <div className="hero-media-card">
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600" 
              alt="High Intensity Athlete Performing Heavy Deadlift" 
              className="hero-image"
            />
            <div className="media-overlay-badge">
              <div className="play-button">
                <Play size={20} fill="#000000" color="#000000" />
              </div>
              <span style={{ color: '#ffffff' }}>Watch Deadlift Technique (1 Min)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
