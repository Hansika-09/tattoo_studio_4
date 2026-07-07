import { MessageCircle, ArrowUp } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>Prince Of Tattoo</h3>
          <p>Turn your story into art. Premium custom tattoos in Bengaluru.</p>
          <div className="footer-socials">
            <a href="https://instagram.com/prince_of_tattoo_" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/919739196452" target="_blank" rel="noreferrer"><MessageCircle /></a>
          </div>
        </div>
        
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#gallery">Portfolio</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3>Contact</h3>
          <p>+91 9739196452</p>
          <p>Bengaluru, Karnataka 560039</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Prince Of Tattoo. All Rights Reserved.</p>
        <button className="scroll-top" onClick={scrollToTop}>
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
