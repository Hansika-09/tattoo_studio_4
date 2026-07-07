import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      
      {/* Basic particle effect using CSS */}
      <div className="particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="hero-content reveal active">
        <h1 className="hero-title">Turn Your Story Into Art.</h1>
        <p className="hero-subtitle">
          Custom Tattoos &bull; Cover Ups &bull; Fine Line &bull; Portrait &bull; Realism &bull; Blackwork &bull; Traditional
        </p>
        <div className="hero-buttons">
          <a href="https://wa.me/919739196452?text=Hello%20Prince%20Of%20Tattoo,%0A%0AI%20would%20like%20to%20book%20a%20tattoo%20consultation." target="_blank" rel="noreferrer" className="btn-primary">
            Book on WhatsApp
          </a>
          <a href="#gallery" className="btn-secondary">
            View Portfolio <ArrowRight size={18} style={{marginLeft: '8px', verticalAlign: 'middle'}}/>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
