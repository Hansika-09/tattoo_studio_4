import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section contact" id="contact">
      <h2 className="section-title reveal">Get In Touch</h2>
      
      <div className="contact-container reveal">
        <div className="contact-info glass">
          <h3>Prince Of Tattoo</h3>
          
          <div className="info-item">
            <MapPin className="info-icon" />
            <p>
              UP, J. Telecom Shop, First Floor, A.G.<br />
              Next to Samatha Dental Clinic<br />
              Dr. Ambedkar Nagar, Pantarapalya<br />
              Nayanda Halli, Bengaluru<br />
              Karnataka – 560039
            </p>
          </div>
          
          <div className="info-item">
            <Phone className="info-icon" />
            <p>+91 9739196452</p>
          </div>
          
          <div className="info-item">
            <MessageCircle className="info-icon" />
            <p>+91 9739196452 (WhatsApp)</p>
          </div>

          <div className="contact-buttons">
            <a href="https://wa.me/919739196452" target="_blank" rel="noreferrer" className="btn-primary">
              WhatsApp
            </a>
            <a href="tel:+919739196452" className="btn-secondary">
              Call Now
            </a>
            <a href="https://instagram.com/prince_of_tattoo_" target="_blank" rel="noreferrer" className="btn-secondary">
              <FaInstagram size={18} />
            </a>
            <a href="https://www.google.com/maps/place/Prince+of+Tattoo+shop/@12.9439133,77.5263147,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3fec4c55c169:0xe4f2cd2efef732d!8m2!3d12.9439133!4d77.5263147!16s%2Fg%2F11mkzxlwb0" target="_blank" rel="noreferrer" className="btn-secondary">
              Get Directions
            </a>
          </div>
        </div>

        <div className="contact-map glass">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.583319803273!2d77.52373977507579!3d12.943918515701986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3fec4c55c169%3A0xe4f2cd2efef732d!2sPrince%20of%20Tattoo%20shop!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '400px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
