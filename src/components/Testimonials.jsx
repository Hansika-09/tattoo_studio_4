import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  { id: 1, name: 'Rahul Sharma', text: 'Amazing experience! The artist understood exactly what I wanted and delivered beyond expectations.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80' },
  { id: 2, name: 'Sneha Reddy', text: 'Very hygienic and professional studio. My fine line tattoo healed perfectly.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80' },
  { id: 3, name: 'Vikram Singh', text: 'Best realism tattoo artist in Bengaluru. Highly recommend Prince Of Tattoo.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80' },
  { id: 4, name: 'Anjali Verma', text: 'Got a cover-up done and you can\'t even tell the old tattoo was there. Masterpiece!', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80' },
  { id: 5, name: 'Karan Patel', text: 'The consultation was great. They took their time to design something unique for me.', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&q=80' },
  { id: 6, name: 'Priya Desai', text: 'Super friendly staff and a very comfortable environment. Will definitely come back for more.', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80' }
];

const Testimonials = () => {
  return (
    <section className="section testimonials">
      <h2 className="section-title reveal">What Our Clients Say</h2>
      <div className="testimonials-grid reveal">
        {reviews.map(review => (
          <div className="review-card glass" key={review.id}>
            <div className="review-header">
              <img src={review.img} alt={review.name} className="reviewer-img" />
              <div>
                <h4>{review.name}</h4>
                <div className="stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-gold)" color="var(--color-gold)" />)}
                </div>
              </div>
            </div>
            <p className="review-text">"{review.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
