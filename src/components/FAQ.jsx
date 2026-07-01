import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'Do I need prior gym experience to join?',
      a: 'Absolutely not! Over 60% of our members start as complete beginners. Our certified coaches walk you through every machine on your first day and correct your posture to keep you safe and confident.'
    },
    {
      q: 'Is there a contract or lock-in period?',
      a: 'No! We believe in full flexibility. You can choose our month-to-month billing standard plan and pause or cancel whenever you need, with zero cancellation fees.'
    },
    {
      q: 'What are the operating timings of the gym?',
      a: 'We are open from Monday to Saturday, 5:00 AM in the morning to 10:00 PM at night. On Sundays, we are closed for deep cleaning and equipment maintenance.'
    },
    {
      q: 'Can I freeze or pause my membership if I travel?',
      a: 'Yes, members on quarterly, half-yearly, or annual packages can freeze their memberships for up to 30 days per year. Just drop a message on our support WhatsApp number before you leave.'
    },
    {
      q: 'What is included in the 3-day Free Trial?',
      a: 'The trial pass gives you 100% full access to the gym floor, cardio deck, locker rooms, steam bath, and one group fitness session. There are zero requirements to enter credit card details.'
    },
    {
      q: 'Do you provide customized diet and meal charts?',
      a: 'Yes! Standard and Premium packages include a professional nutritional layout designed using locally available, healthy grocery items. We update your meal tracking guide every month based on your weight goals.'
    }
  ];

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding faq-section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header">
          <span className="section-subtitle">FAQ</span>
          <h2 className="section-title">Common Member Questions</h2>
          <p className="section-desc">Got doubts? We have compiled the top questions asked by visitors to help you get started quickly.</p>
        </div>

        <div className="faq-accordion-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                className={`faq-item bg-glassmorphism ${isOpen ? 'active' : ''}`} 
                key={idx}
              >
                <button 
                  className="faq-question-btn" 
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <span className="faq-icon-wrapper">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>
                <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                  <p className="faq-answer">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
