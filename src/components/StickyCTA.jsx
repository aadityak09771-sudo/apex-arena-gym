import React from 'react';
import { MessageCircle, Ticket } from 'lucide-react';

export default function StickyCTA() {
  const handleClaim = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('contact-name');
      if (nameInput) nameInput.focus();
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi Apex Arena! I want to claim my 3-Day Free Trial pass.");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <div className="sticky-cta-mobile">
      <button className="sticky-btn whatsapp-cta" onClick={handleWhatsApp}>
        <MessageCircle size={20} fill="#ffffff" />
        <span>WhatsApp</span>
      </button>
      <button className="sticky-btn claim-cta" onClick={handleClaim}>
        <Ticket size={20} />
        <span>Free Trial Pass</span>
      </button>
    </div>
  );
}
