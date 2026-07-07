import './About.css';

const About = () => {
  return (
    <section className="section about" id="about">
      <div className="about-container reveal">
        <div className="about-image glass">
          <img 
            src="https://images.unsplash.com/photo-1590242590497-2263d9171b3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Tattoo artist working" 
          />
        </div>
        <div className="about-content">
          <h2 className="section-title" style={{textAlign: 'left'}}>The Art of Ink</h2>
          <p>
            At <strong>Prince Of Tattoo</strong>, we believe every tattoo tells a unique story. Located in the heart of Bengaluru, our studio is dedicated to transforming your ideas into breathtaking, custom artwork.
          </p>
          <p>
            Our experienced artists specialize in a wide range of styles, from intricate fine line and realism to bold traditional and blackwork. We pride ourselves on providing a comfortable environment with strict hygiene standards, using only sterile equipment and imported premium tattoo inks.
          </p>
          <p>
            Whether it's your first tattoo or an addition to your collection, we offer a creative consultation to ensure your design is perfect. Experience passion, precision, and artistry at Prince Of Tattoo.
          </p>
          <div className="stats-container">
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Tattoos</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
