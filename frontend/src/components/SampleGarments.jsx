import React from 'react';
import { Shirt } from 'lucide-react';

const SAMPLE_GARMENTS = [
  { id: 1, name: 'White T-Shirt',        url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop', category: 'Top'   },
  { id: 2, name: 'Blue Denim Shirt',     url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop', category: 'Top'   },
  { id: 3, name: 'Black Hoodie',         url: 'https://images.unsplash.com/photo-1565693413579-8ff3fdc1b03b?w=400&h=500&fit=crop', category: 'Top'   },
  { id: 4, name: 'White Formal Shirt',   url: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop', category: 'Top'   },
  { id: 5, name: 'Brown Leather Jacket', url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop', category: 'Top'   },
  { id: 6, name: 'Floral Summer Dress',  url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop', category: 'Dress' },
];

const SampleGarments = ({ onSelect }) => {
  const urlToFile = async (url, filename) => {
    const res  = await fetch(url);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  };

  const handleSelect = async (garment) => {
    try {
      const file = await urlToFile(garment.url, `${garment.name}.jpg`);
      onSelect(file);
    } catch {
      alert('Could not load sample garment. Please upload your own image.');
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Shirt size={15} style={{ color: 'var(--accent)' }} />
        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Or pick a sample garment
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {SAMPLE_GARMENTS.map((g) => (
          <button
            key={g.id}
            onClick={() => handleSelect(g)}
            className="group relative rounded-xl overflow-hidden transition-all duration-200"
            style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <img
              src={g.url}
              alt={g.name}
              className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = 'https://placehold.co/400x500/162019/22c55e?text=No+Image';
              }}
            />
            {/* Category badge */}
            <div className="absolute top-1.5 left-1.5">
              <span
                className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                style={{
                  background: g.category === 'Dress' ? 'rgba(236,72,153,0.75)' : 'rgba(22,163,74,0.75)',
                  color: '#fff',
                }}
              >
                {g.category}
              </span>
            </div>
            {/* Name on hover */}
            <div className="absolute inset-0 flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82), transparent)' }}
            >
              <span className="text-white text-xs font-medium text-left leading-tight">{g.name}</span>
            </div>
          </button>
        ))}
      </div>

      <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
        Click any garment to select it
      </p>
    </div>
  );
};

export default SampleGarments;