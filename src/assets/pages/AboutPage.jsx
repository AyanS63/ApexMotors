import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <header className="page-header">
        <h1>About APEX MOTORS</h1>
        <p className="subtitle">
          Driven by adrenaline, precision, and the pursuit of the perfect ride.
        </p>
      </header>


      <section className="about-section mission-section">
        <h2>Our Mission</h2>
        <div className="mission-content">
            <p>
              At APEX MOTORS, we don't just sell superbikes; we fuel passions. Our mission is to connect riders with the world's most technologically advanced and exhilarating two-wheeled machines. We strive to offer an unmatched buying experience, backed by expert knowledge and dedicated, track-proven service.
            </p>
            <p>
              We believe the superbiking experience begins long before the throttle twist—it starts with trust, quality, and community.
            </p>
        </div>
      </section>

     <section className="about-section history-section">
        <h2>Our Legacy</h2>
        <div className="timeline">
            <div className="timeline-item">
                <h3>2010: The Foundation</h3>
                <p>Founded by racers who believed the showroom experience should match the excitement of the track. Started with a focus on custom tuning and performance parts.</p>
            </div>
            <div className="timeline-item">
                <h3>2015: Official Dealer Status</h3>
                <p>Secured exclusive partnerships with top manufacturers, including **Ducati, BMW Motorrad, and Kawasaki**, establishing us as a premier dealer in the hyperbike market.</p>
            </div>
            <div className="timeline-item">
                <h3>2020: Track & Community Focus</h3>
                <p>Launched our dedicated track support program, offering clients specialized tuning and coaching at major circuits nationwide.</p>
            </div>
        </div>
      </section>


      <section className="about-section cta-section">
        <h2>Meet Our Experts</h2>
        <p>
          Our team is comprised of certified mechanics, seasoned track enthusiasts, and riding coaches ready to guide you to your perfect superbike.
        </p>
        <button className="btn-cta-about">Schedule a Consultation</button>
      </section>
    </div>
  );
};

export default AboutPage
