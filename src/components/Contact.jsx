import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2, Dumbbell } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', note: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    
    // Mock API request
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: '', phone: '', note: '' });
    }, 1500);
  };

  const handleWhatsApp = () => {
    // Redirects to a WhatsApp number with standard templates
    const message = encodeURIComponent("Hi Apex Arena! I want to claim my 3-Day Free Trial pass. Please let me know the timing details.");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get Started</span>
          <h2 className="section-title">Claim Your 3-Day Free Pass</h2>
          <p className="section-desc">Fill out your details below. We will send the trial pass directly to your phone via SMS/WhatsApp.</p>
        </div>

        <div className="contact-grid">
          {/* Form Side */}
          <div className="contact-form-wrapper bg-glassmorphism">
            {showSuccess ? (
              <div className="success-state">
                <CheckCircle2 size={60} color="var(--color-accent)" className="success-icon" />
                <h3 className="success-title">Trial Activated!</h3>
                <p className="success-desc">
                  Thank you! We have sent a validation code to your mobile number. Simply show this text code to the front desk inside 7 days to redeem your pass.
                </p>
                <button className="btn btn-primary" onClick={() => setShowSuccess(false)}>
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="lead-form">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    pattern="[0-9]{10}"
                    placeholder="Enter 10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-note">Workout Target (Optional)</label>
                  <textarea
                    id="contact-note"
                    rows="3"
                    placeholder="e.g., Weight loss, muscle tone, general health..."
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : <>Activate Pass <Send size={16} /></>}
                </button>

                <div className="form-or-divider">
                  <span>OR CHAT DIRECTLY</span>
                </div>

                <button 
                  type="button" 
                  className="btn btn-secondary whatsapp-btn" 
                  onClick={handleWhatsApp}
                  style={{ display: 'flex', gap: '0.5rem', width: '100%', justifyContent: 'center' }}
                >
                  <MessageSquare size={18} fill="#25d366" color="#25d366" />
                  <span>Send WhatsApp Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Details & Map Side */}
          <div className="contact-info-wrapper">
            <div className="info-cards">
              <div className="info-card bg-glassmorphism">
                <MapPin className="info-icon" />
                <div>
                  <h4>Location Address</h4>
                  <p>123 Gym Lane, Sector 5, Near Market Circle, India</p>
                </div>
              </div>

              <div className="info-card bg-glassmorphism">
                <Phone className="info-icon" />
                <div>
                  <h4>Contact Support</h4>
                  <p>+91 98765 43210</p>
                  <p>support@apexarenafitness.com</p>
                </div>
              </div>

              <div className="info-card bg-glassmorphism">
                <Clock className="info-icon" />
                <div>
                  <h4>Operating Timings</h4>
                  <p>Mon - Sat: 5:00 AM - 10:00 PM</p>
                  <p style={{ color: 'var(--color-accent)' }}>Sunday: Closed (Sanitization)</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed Mock */}
            <div className="map-container bg-glassmorphism">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996160161439!2d77.3756858150825!3d28.629881882420078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceff13f707f1b%3A0xe5c4df7db7908b8d!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1652438902345!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: 'var(--border-radius-md)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Apex Arena Location Map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer bg-glassmorphism" style={{ marginTop: '5rem', padding: '3rem 2rem 2rem 2rem', borderRadius: 'var(--border-radius-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
            <a href="#home" className="logo" style={{ fontSize: '1.25rem' }}>
              <Dumbbell size={24} />
              <span>APEX<span style={{ color: 'var(--color-accent)' }}>ARENA</span></span>
            </a>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
              © {new Date().getFullYear()} Apex Arena Fitness. All Rights Reserved. Built with React & Vanilla CSS.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
