import { useState } from 'react';
import { Send } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    idea: '',
    placement: '',
    size: '',
    budget: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, date, idea, placement, size, budget } = formData;
    
    const message = `Hello Prince Of Tattoo,
    
Name: ${name}
Phone: ${phone}
Preferred Date: ${date}
Tattoo Idea: ${idea}
Placement: ${placement}
Approx Size: ${size}
Budget: ${budget}

I would like to book a consultation.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919739196452?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="section booking" id="book">
      <div className="booking-container reveal glass">
        <h2 className="section-title" style={{marginBottom: '10px'}}>Book Consultation</h2>
        <p style={{textAlign: 'center', marginBottom: '40px', color: '#ccc'}}>
          Fill out the form below to start your tattoo journey.
        </p>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} />
          </div>
          
          <div className="form-group">
            <input type="date" name="date" required onChange={handleChange} />
            <input type="text" name="placement" placeholder="Body Placement" required onChange={handleChange} />
          </div>
          
          <div className="form-group">
            <input type="text" name="size" placeholder="Approximate Size (e.g., 4x4 inches)" required onChange={handleChange} />
            <input type="text" name="budget" placeholder="Estimated Budget" required onChange={handleChange} />
          </div>
          
          <textarea 
            name="idea" 
            rows="5" 
            placeholder="Describe your tattoo idea in detail..." 
            required 
            onChange={handleChange}
          ></textarea>
          
          <button type="submit" className="btn-primary submit-btn">
            Book on WhatsApp <Send size={18} style={{marginLeft: '8px', verticalAlign: 'middle'}}/>
          </button>
        </form>
      </div>
    </section>
  );
};

export default Booking;
