import { useState, useEffect } from 'react';
import './Gallery.css';
import { X, ZoomIn } from 'lucide-react';

const placeholderImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=500&q=80', category: 'realism', title: 'Realism Portrait' },
  { id: 2, src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=500&q=80', category: 'traditional', title: 'Traditional Eagle' },
  { id: 3, src: 'https://images.unsplash.com/photo-1568515387631-8b00f06f2eb3?w=500&q=80', category: 'blackwork', title: 'Blackwork Mandala' },
  { id: 4, src: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?w=500&q=80', category: 'fineline', title: 'Fine Line Floral' },
  { id: 5, src: 'https://images.unsplash.com/photo-1601639016149-bc94db43fae0?w=500&q=80', category: 'realism', title: 'Animal Realism' },
  { id: 6, src: 'https://images.unsplash.com/photo-1600120140888-0d3ee78b277b?w=500&q=80', category: 'custom', title: 'Custom Lettering' },
];

const filters = ['All', 'Realism', 'Traditional', 'Blackwork', 'Fine Line', 'Custom'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredImages = activeFilter === 'All' 
    ? placeholderImages 
    : placeholderImages.filter(img => img.category.toLowerCase() === activeFilter.toLowerCase().replace(' ', ''));

  useEffect(() => {
    // Load Instagram embed script dynamically
    const script = document.createElement('script');
    script.src = "//www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="section gallery" id="gallery">
      <h2 className="section-title reveal">Our Portfolio</h2>
      
      <div className="gallery-filters reveal">
        {filters.map(filter => (
          <button 
            key={filter} 
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="masonry-grid reveal">
        {filteredImages.map(img => (
          <div className="masonry-item" key={img.id} onClick={() => setLightboxImg(img.src)}>
            <img src={img.src} alt={img.title} loading="lazy" />
            <div className="item-overlay">
              <ZoomIn size={32} color="#fff" />
              <h4>{img.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <button className="close-lightbox"><X size={32} /></button>
          <img src={lightboxImg} alt="Enlarged tattoo" onClick={e => e.stopPropagation()} />
        </div>
      )}

      <div className="instagram-section reveal" style={{marginTop: '80px'}}>
        <h3 style={{textAlign: 'center', marginBottom: '30px', color: 'var(--color-gold)'}}>Latest from Instagram</h3>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <blockquote 
            className="instagram-media" 
            data-instgrm-permalink="https://www.instagram.com/prince_of_tattoo_/" 
            data-instgrm-version="14" 
            style={{ background: '#FFF', border: '0', borderRadius: '3px', boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)', margin: '1px', maxWidth: '540px', minWidth: '326px', padding: '0', width: '99.375%', WebkitCalc: '100% - 2px', calc: '100% - 2px' }}>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
