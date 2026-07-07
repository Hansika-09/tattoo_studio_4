import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="navbar-container">
        <div className="logo">
          <a href="#">
            <h2>Prince Of Tattoo</h2>
          </a>
        </div>
        
        <div className={`nav-links ${mobileMenuOpen ? 'active glass' : ''}`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          
          <div className="nav-socials">
            <a href="https://instagram.com/prince_of_tattoo_" target="_blank" rel="noreferrer">
              <FaInstagram size={20} />
            </a>
            <a href="https://wa.me/919739196452?text=Hello%20Prince%20Of%20Tattoo,%0A%0AI%20would%20like%20to%20book%20a%20tattoo%20consultation." target="_blank" rel="noreferrer" className="btn-primary nav-btn">
              <MessageCircle size={18} style={{marginRight: '8px'}}/> Book Now
            </a>
          </div>
        </div>

        <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
