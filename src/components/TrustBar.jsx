import React from 'react';
import { Users, Award, ShieldCheck, Heart } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    { icon: <Users size={24} />, number: '500+', label: 'Active Members' },
    { icon: <Award size={24} />, number: '4.9★', label: 'Google Rating' },
    { icon: <ShieldCheck size={24} />, number: '12+', label: 'Certified Trainers' },
    { icon: <Heart size={24} />, number: '8+ Yrs', label: 'Helping Locals Fit' },
  ];

  return (
    <section className="trust-bar-section">
      <div className="container">
        <div className="trust-bar-grid bg-glassmorphism">
          {stats.map((stat, idx) => (
            <div className="trust-item" key={idx}>
              <div className="trust-icon-wrapper">
                {stat.icon}
              </div>
              <div className="trust-text">
                <span className="trust-number">{stat.number}</span>
                <span className="trust-label">{stat.label}</span>
              </div>
              {idx < stats.length - 1 && <div className="trust-divider"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
