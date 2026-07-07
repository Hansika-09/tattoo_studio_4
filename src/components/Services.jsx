import { PenTool, Scissors, Type, Heart, Droplet, User, Circle, Hexagon, Star } from 'lucide-react';
import './Services.css';

const servicesList = [
  { title: 'Custom Tattoos', icon: <PenTool size={32} />, desc: 'Unique designs tailored specifically for you.' },
  { title: 'Portrait Tattoos', icon: <User size={32} />, desc: 'Hyper-realistic portraits of your loved ones.' },
  { title: 'Fine Line', icon: <Scissors size={32} />, desc: 'Delicate, detailed, and minimalist designs.' },
  { title: 'Blackwork', icon: <Droplet size={32} />, desc: 'Bold, solid black ink patterns and imagery.' },
  { title: 'Traditional', icon: <Star size={32} />, desc: 'Classic bold lines and bright colors.' },
  { title: 'Geometric', icon: <Hexagon size={32} />, desc: 'Symmetrical patterns and sacred geometry.' },
  { title: 'Name Tattoos', icon: <Type size={32} />, desc: 'Elegant lettering and calligraphy.' },
  { title: 'Couple Tattoos', icon: <Heart size={32} />, desc: 'Matching designs to celebrate your bond.' },
  { title: 'Cover-Up', icon: <Circle size={32} />, desc: 'Transform old tattoos into beautiful new art.' }
];

const Services = () => {
  return (
    <section className="section services" id="services">
      <h2 className="section-title reveal">Our Services</h2>
      <div className="services-grid">
        {servicesList.map((service, index) => (
          <div className="service-card glass reveal" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
