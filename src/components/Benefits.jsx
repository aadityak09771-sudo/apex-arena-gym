import React from 'react';
import { Shield, Sparkles, Smile, Clock, MapPin, Award } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: <Clock size={28} />,
      title: '24/7 Flex Access',
      desc: 'Work out on your own schedule. Open early morning to late night, fits perfectly with shift schedules or busy routines.'
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Premium Strength Gear',
      desc: 'Top-tier loaded plates, dumbbells up to 50kg, custom cable systems, and high-quality cardio machines.'
    },
    {
      icon: <Award size={28} />,
      title: 'Certified Coaches',
      desc: 'Highly trained professionals who focus on correct posture, safe lifting techniques, and real scientific weight goals.'
    },
    {
      icon: <Shield size={28} />,
      title: 'AC & Clean Hygiene',
      desc: 'Deep sanitized facilities, fully air-conditioned halls, purified drinking water, and private changing rooms.'
    },
    {
      icon: <Smile size={28} />,
      title: 'No-Judgement Vibe',
      desc: 'Whether you are a beginner lifting your first empty bar or an elite athlete, our community is open, friendly, and supportive.'
    },
    {
      icon: <MapPin size={28} />,
      title: 'Central Prime Location',
      desc: 'Situated right in the center of town with dedicated free parking spaces for cars and bikes.'
    }
  ];

  return (
    <section id="benefits" className="section-padding benefits-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Why Us</span>
          <h2 className="section-title">Designed for Real Local Results</h2>
          <p className="section-desc">We build the ultimate training environment with none of the typical gym headaches.</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, idx) => (
            <div className="benefit-card bg-glassmorphism card-hover" key={idx}>
              <div className="benefit-icon-wrapper">
                {benefit.icon}
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
