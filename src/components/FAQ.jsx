import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  { q: 'Does tattooing hurt?', a: 'Pain varies depending on placement and your pain tolerance, but most describe it as a scratching sensation. We try to make you as comfortable as possible.' },
  { q: 'How much does it cost?', a: 'Our minimum charge is ₹1500. Final pricing depends on size, detail, and placement. Contact us for a quote.' },
  { q: 'How long does a tattoo take?', a: 'A small simple design might take 30 mins, while full sleeves or detailed realism can take multiple full-day sessions.' },
  { q: 'How do I prepare?', a: 'Get a good night\'s sleep, eat a solid meal before coming, and stay hydrated. Do not consume alcohol 24 hours prior.' },
  { q: 'How do I care for my tattoo?', a: 'We will provide detailed written aftercare instructions. Keep it clean, moisturize lightly, and avoid sun and swimming for 2 weeks.' },
  { q: 'Do you offer cover-up tattoos?', a: 'Yes! We specialize in cover-ups and re-working old tattoos. Book a consultation so we can see the existing tattoo.' },
  { q: 'Can I bring my own design?', a: 'Absolutely. You can bring references, and we will redraw them to ensure they make a perfect, long-lasting tattoo.' }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq" id="faq">
      <h2 className="section-title reveal">Frequently Asked Questions</h2>
      <div className="faq-container reveal">
        {faqs.map((faq, index) => (
          <div className={`faq-item glass ${openIndex === index ? 'open' : ''}`} key={index} onClick={() => toggleFAQ(index)}>
            <div className="faq-question">
              <h3>{faq.q}</h3>
              {openIndex === index ? <ChevronUp size={24} color="var(--color-gold)" /> : <ChevronDown size={24} />}
            </div>
            <div className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
