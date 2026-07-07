import './Process.css';
import { MessageSquare, PenTool, Focus, Droplet, HeartPulse } from 'lucide-react';

const processSteps = [
  { id: 1, title: 'Consultation', desc: 'Discuss your ideas, budget, and placement.', icon: <MessageSquare size={24} /> },
  { id: 2, title: 'Design Discussion', desc: 'We sketch and refine your custom artwork.', icon: <PenTool size={24} /> },
  { id: 3, title: 'Stencil Placement', desc: 'Preview the design exactly where you want it.', icon: <Focus size={24} /> },
  { id: 4, title: 'Tattoo Session', desc: 'Sit back while our artist brings the design to life.', icon: <Droplet size={24} /> },
  { id: 5, title: 'Aftercare Guidance', desc: 'Learn how to heal your new tattoo perfectly.', icon: <HeartPulse size={24} /> },
];

const Process = () => {
  return (
    <section className="section process" id="process">
      <h2 className="section-title reveal">The Tattoo Process</h2>
      <div className="timeline reveal">
        {processSteps.map((step, index) => (
          <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} key={step.id}>
            <div className="timeline-content glass">
              <div className="timeline-icon">{step.icon}</div>
              <h3>Step {step.id}: {step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
