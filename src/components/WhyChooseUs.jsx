import { CheckCircle2 } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  'Experienced Artists',
  'Premium Quality Ink',
  'Hygienic Environment',
  'Personalized Designs',
  'Affordable Pricing',
  'Friendly Consultation',
  'Modern Equipment',
  'Customer Satisfaction'
];

const WhyChooseUs = () => {
  return (
    <section className="section why-us">
      <div className="why-us-container reveal">
        <div className="why-us-content">
          <h2 className="section-title" style={{textAlign: 'left', marginBottom: '20px'}}>Why Choose Us</h2>
          <p className="why-us-desc">
            At Prince Of Tattoo, we prioritize your safety, comfort, and satisfaction. Our studio provides a luxurious experience from the moment you walk in.
          </p>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div className="reason-item" key={index}>
                <CheckCircle2 className="reason-icon" size={20} />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="why-us-image glass">
          <img src="https://images.unsplash.com/photo-1560935544-78351543de2b?w=800&q=80" alt="Tattoo equipment" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
