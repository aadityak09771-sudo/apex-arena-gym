import React, { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight, Star } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [
    {
      name: 'Amit Sharma',
      age: 28,
      achievement: 'Lost 14 kg & built core muscle',
      timeframe: '90 Days',
      quote: 'Apex Arena completely changed my fitness routine. The trainers correct my form every single session. The atmosphere is highly motivating, and transparent pricing meant no annoying unexpected charges.',
      imageBefore: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      imageAfter: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      rating: 5
    },
    {
      name: 'Priya Patel',
      age: 25,
      achievement: 'Toned arms, improved flexibility & stamina',
      timeframe: '60 Days',
      quote: 'Being a complete beginner, I was very nervous about joining. But the staff here was extremely welcoming. Yoga and Zumba classes are energetic, and the AC hall makes summers comfortable!',
      imageBefore: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
      imageAfter: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      rating: 5
    },
    {
      name: 'Rohan Dev',
      age: 32,
      achievement: 'Gain 6kg of lean muscle mass',
      timeframe: '120 Days',
      quote: 'The equipment quality here is outstanding. The heavy dumbbell section up to 50kg is perfectly maintained. Customized diet charts combined with heavy weight guidance did wonders for my muscle gain.',
      imageBefore: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
      imageAfter: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
      rating: 5
    }
  ];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[activeIdx];

  return (
    <section id="testimonials" className="section-padding testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Real Stories</span>
          <h2 className="section-title">Local Member Transformations</h2>
          <p className="section-desc">Proof beats promises. Check out the real physical transformations achieved by our members.</p>
        </div>

        <div className="testimonial-slider bg-glassmorphism">
          {/* Transformation Media */}
          <div className="transformation-container">
            <div className="photo-box">
              <span className="photo-label">Before</span>
              <img src={active.imageBefore} alt={`${active.name} before`} className="transform-photo" />
            </div>
            <div className="photo-divider-line">
              <div className="versus-badge">VS</div>
            </div>
            <div className="photo-box">
              <span className="photo-label highlight">After</span>
              <img src={active.imageAfter} alt={`${active.name} after`} className="transform-photo active-photo" />
            </div>
          </div>

          {/* Review Text */}
          <div className="testimonial-text-wrapper">
            <div className="quote-icon-box">
              <Quote size={40} fill="var(--bg-accent-glass)" color="var(--color-accent)" />
            </div>

            <div className="stars-wrapper">
              {[...Array(active.rating)].map((_, i) => (
                <Star key={i} size={18} fill="var(--color-accent)" color="var(--color-accent)" />
              ))}
            </div>

            <p className="testimonial-quote">"{active.quote}"</p>

            <div className="testimonial-meta">
              <div>
                <h3 className="testimonial-name">{active.name}, {active.age}</h3>
                <span className="testimonial-badge">{active.achievement} ({active.timeframe})</span>
              </div>
              <div className="slider-controls">
                <button className="slider-btn" onClick={handlePrev} aria-label="Previous testimonial">
                  <ArrowLeft size={18} />
                </button>
                <button className="slider-btn" onClick={handleNext} aria-label="Next testimonial">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
