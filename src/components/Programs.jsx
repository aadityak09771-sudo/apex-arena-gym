import React, { useState } from 'react';
import { Flame, Dumbbell, Activity, Compass, Calendar, ArrowUpRight } from 'lucide-react';

export default function Programs() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Programs' },
    { id: 'strength', label: 'Strength' },
    { id: 'cardio', label: 'Cardio' },
    { id: 'wellness', label: 'Wellness & Diet' },
  ];

  const programsData = [
    {
      id: 1,
      category: 'strength',
      icon: <Dumbbell size={24} />,
      title: 'Weight & Strength Training',
      duration: '45-60 Min',
      intensity: 'High',
      desc: 'Build lean muscle, increase bone density, and supercharge your metabolism using free weights, squat racks, and loaded machines.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 2,
      category: 'cardio',
      icon: <Flame size={24} />,
      title: 'HIIT & Cardio Blast',
      duration: '30-45 Min',
      intensity: 'Maximum',
      desc: 'Burn fat fast and boost cardiovascular endurance with high-intensity interval training, sprint runs, rowers, and air bikes.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 3,
      category: 'wellness',
      icon: <Compass size={24} />,
      title: 'Yoga & Flexibility Core',
      duration: '60 Min',
      intensity: 'Low',
      desc: 'Improve flexibility, balance, and core strength while relieving stress and improving joint mobility with professional flow coaches.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 4,
      category: 'strength',
      icon: <Activity size={24} />,
      title: '1-on-1 Personal Training',
      duration: 'Flexible',
      intensity: 'Custom',
      desc: 'Receive customized exercise routines, personal posture corrections, and daily accountability directly from a dedicated coach.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 5,
      category: 'cardio',
      icon: <Flame size={24} />,
      title: 'Zumba & Group Dance',
      duration: '50 Min',
      intensity: 'Medium',
      desc: 'Combine high-energy dance choreography with calorie-torching fun. Excellent group dynamic that makes cardio feel like a party.',
      image: 'https://images.unsplash.com/photo-1524594152303-9fd13543dd6e?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 6,
      category: 'wellness',
      icon: <Compass size={24} />,
      title: 'Diet & Nutrition Consulting',
      duration: 'Flexible',
      intensity: 'Custom',
      desc: 'Get macro-nutrient meal layouts, healthy local grocery charts, and weekly progress assessments to complement your training.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const filteredPrograms = activeTab === 'all' 
    ? programsData 
    : programsData.filter(p => p.category === activeTab);

  const handleBook = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="section-padding programs-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Programs</span>
          <h2 className="section-title">Unlock Your Physical Peak</h2>
          <p className="section-desc">We offer multiple specialized workouts to guarantee you reach your target transformation.</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="programs-grid">
          {filteredPrograms.map(prog => (
            <div className="program-card bg-glassmorphism card-hover" key={prog.id}>
              <div className="program-image-wrapper">
                <img src={prog.image} alt={prog.title} className="program-image" />
                <span className="program-badge">{prog.category}</span>
              </div>
              <div className="program-body">
                <div className="program-icon-title">
                  <div className="program-icon">{prog.icon}</div>
                  <h3 className="program-card-title">{prog.title}</h3>
                </div>
                <p className="program-desc">{prog.desc}</p>
                <div className="program-meta">
                  <span><strong>Duration:</strong> {prog.duration}</span>
                  <span><strong>Intensity:</strong> {prog.intensity}</span>
                </div>
                <button className="btn btn-outline-accent program-btn" onClick={handleBook}>
                  Book Session <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
