import React from 'react';
import { Award, Dumbbell } from 'lucide-react';

export default function Trainers() {
  const trainers = [
    {
      name: 'Vikram Singh',
      role: 'Head Strength Coach',
      specialty: 'Powerlifting & Injury Rehab',
      experience: '10+ Years Experience',
      certification: 'Gold Medalist, ISA Certified',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Sneha Kapoor',
      role: 'Zumba & Aerobics Lead',
      specialty: 'Weight Loss & Group HIIT',
      experience: '6+ Years Experience',
      certification: 'ZIN Certified, CPR Qualified',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=300'
    },
    {
      name: 'Karan Mehra',
      role: 'Senior Nutritionist',
      specialty: 'Bodybuilding & Diet Design',
      experience: '8+ Years Experience',
      certification: 'K11 Certified, Sports Nutritionist',
      image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&q=80&w=300'
    }
  ];

  const handleBookSession = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="trainers" className="section-padding trainers-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">The Experts</span>
          <h2 className="section-title">Coached by Certified Professionals</h2>
          <p className="section-desc">Get correct posture advice, custom diet charts, and safe heavy lifting protocols from our top team.</p>
        </div>

        <div className="trainers-grid">
          {trainers.map((t, idx) => (
            <div className="trainer-card bg-glassmorphism card-hover" key={idx}>
              <div className="trainer-img-wrapper">
                <img src={t.image} alt={t.name} className="trainer-image" />
                <div className="trainer-socials">
                  <a href="#instagram" className="social-link" aria-label={`${t.name} Instagram`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </a>
                  <a href="#twitter" className="social-link" aria-label={`${t.name} Twitter`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                    </svg>
                  </a>
                  <a href="#linkedin" className="social-link" aria-label={`${t.name} LinkedIn`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect width="4" height="12" x="2" y="9"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </a>
                </div>
              </div>
              
              <div className="trainer-info">
                <h3 className="trainer-name">{t.name}</h3>
                <span className="trainer-role">{t.role}</span>
                
                <hr className="trainer-divider" />

                <div className="trainer-specs">
                  <div className="spec-item">
                    <Dumbbell size={16} />
                    <span>{t.specialty}</span>
                  </div>
                  <div className="spec-item">
                    <Award size={16} />
                    <span>{t.certification}</span>
                  </div>
                </div>

                <button className="btn btn-secondary trainer-btn" onClick={handleBookSession}>
                  Book Session with {t.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
