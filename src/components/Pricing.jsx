import React, { useState } from 'react';
import { Check, Info, ShieldCheck } from 'lucide-react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Basic Plan',
      priceMonthly: 1200,
      priceAnnual: 10000,
      popular: false,
      features: [
        'Full access to gym floor',
        'Modern strength equipment',
        'Standard locker room access',
        'Free high-speed WiFi',
        '1 Free general physical assessment',
        'Operating hours entry (5AM - 10PM)'
      ],
      cta: 'Choose Basic Plan'
    },
    {
      name: 'Standard Plan',
      priceMonthly: 1999,
      priceAnnual: 17999,
      popular: true,
      badge: 'Best Value',
      features: [
        'Everything in Basic Plan',
        'Air-conditioned hall access',
        'Steam bath (twice a month)',
        'Access to group yoga/cardio classes',
        'Personal locker storage',
        'Customized diet roadmap layout',
        'Dedicated certified coach guidance'
      ],
      cta: 'Claim Free Trial'
    },
    {
      name: 'Premium Plan',
      priceMonthly: 3500,
      priceAnnual: 32000,
      popular: false,
      features: [
        'Everything in Standard Plan',
        'Unlimited steam room access',
        '1-on-1 Personal Trainer (8 sessions/mo)',
        'Monthly bio-impedance body scan',
        'Priority workout equipment slots',
        'Complimentary workout shakes (4/mo)',
        '24/7 unlimited gate entry key'
      ],
      cta: 'Choose Premium Plan'
    }
  ];

  const handleClaim = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Pre-fill form if needed or focus it
      const nameInput = document.getElementById('contact-name');
      if (nameInput) nameInput.focus();
    }
  };

  return (
    <section id="pricing" className="section-padding pricing-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Memberships</span>
          <h2 className="section-title">Transparent Pricing. No Joining Fees.</h2>
          <p className="section-desc">Choose the right package for your transformation journey. Save up to 20% by locking in annual plans.</p>
        </div>

        {/* Pricing Toggle */}
        <div className="pricing-toggle-wrapper">
          <span className={`toggle-label ${!isAnnual ? 'active' : ''}`}>Monthly</span>
          <button className="pricing-toggle-btn" onClick={() => setIsAnnual(!isAnnual)} aria-label="Toggle annual pricing">
            <span className={`toggle-dot ${isAnnual ? 'annual' : ''}`}></span>
          </button>
          <span className={`toggle-label ${isAnnual ? 'active' : ''}`}>
            Annually <span className="discount-badge">Save 20%</span>
          </span>
        </div>

        {/* Plans Grid */}
        <div className="pricing-grid">
          {plans.map((plan, idx) => (
            <div 
              className={`pricing-card bg-glassmorphism ${plan.popular ? 'popular-card' : ''}`} 
              key={idx}
            >
              {plan.popular && <span className="popular-badge">{plan.badge}</span>}
              <h3 className="pricing-plan-name">{plan.name}</h3>
              
              <div className="pricing-price-wrapper">
                <span className="currency">₹</span>
                <span className="price">
                  {isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly}
                </span>
                <span className="duration">/mo</span>
              </div>
              
              <p className="pricing-billing-info">
                {isAnnual 
                  ? `Billed annually at ₹${plan.priceAnnual.toLocaleString('en-IN')}` 
                  : 'Billed month-to-month'}
              </p>

              <hr className="pricing-divider" />

              <ul className="pricing-features">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx}>
                    <Check size={18} className="check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`btn pricing-card-btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                onClick={handleClaim}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-footer-tip bg-glassmorphism">
          <Info size={18} />
          <span><strong>Free Trial Note:</strong> All standard packages come with a 3-day full-access pass. No credit card or advance fees required to activate.</span>
        </div>
      </div>
    </section>
  );
}
