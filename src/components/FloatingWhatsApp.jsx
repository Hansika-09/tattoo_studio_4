import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/919739196452?text=Hello%20Prince%20Of%20Tattoo,%0A%0AI%20would%20like%20to%20book%20a%20tattoo%20consultation." 
      target="_blank" 
      rel="noreferrer" 
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
};

export default FloatingWhatsApp;
