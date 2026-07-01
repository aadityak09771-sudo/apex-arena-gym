import React, { useState } from 'react';
import { Eye } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Zones' },
    { id: 'strength', label: 'Strength Area' },
    { id: 'cardio', label: 'Cardio Deck' },
    { id: 'studio', label: 'Group Studio' },
    { id: 'facilities', label: 'Facilities & Locker' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'strength',
      title: 'Free Weight Section',
      image: 'https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&q=80&w=450'
    },
    {
      id: 2,
      category: 'cardio',
      title: 'Treadmill Row',
      image: 'https://images.unsplash.com/photo-1578762560072-46cf124c2ed2?auto=format&fit=crop&q=80&w=450'
    },
    {
      id: 3,
      category: 'studio',
      title: 'Zumba & Yoga Floor',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=450'
    },
    {
      id: 4,
      category: 'strength',
      title: 'Heavy Cable Rigs',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=450'
    },
    {
      id: 5,
      category: 'facilities',
      title: 'Steam & Shower Rooms',
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=450'
    },
    {
      id: 6,
      category: 'cardio',
      title: 'Rowers & Air Bikes',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=450'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="section-padding gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Walkthrough</span>
          <h2 className="section-title">Our Premium Training Facility</h2>
          <p className="section-desc">Take a visual tour inside our air-conditioned fitness floor, group studios, and hygiene spaces.</p>
        </div>

        {/* Gallery Filters */}
        <div className="filter-tabs" style={{ marginBottom: '3rem' }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-tab ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map(item => (
            <div className="gallery-card card-hover" key={item.id}>
              <img src={item.image} alt={item.title} className="gallery-image" />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <div className="view-icon">
                    <Eye size={20} />
                  </div>
                  <h3 className="gallery-image-title">{item.title}</h3>
                  <span className="gallery-image-category">{item.category.toUpperCase()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
