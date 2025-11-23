import React from 'react';
import './LegalPage.css';

const PrivacyPolicyPage = () => {
  return (
    <div className="legal-page">
      <h1>Privacy Policy</h1>
      <p className="last-updated">Last Updated: October 23, 2025</p>

      <section className="legal-section">
        <h2>1. Information We Collect</h2>
        <p>
          We collect personal identification information (Name, email address, phone number) when you voluntarily submit inquiries, book a test ride, or subscribe to our newsletter. We also collect non-personal data (browser type, IP address) via cookies to improve site performance and analytics.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. How We Use Your Information</h2>
        <p>Your information is used to:</p>
        <ul>
          <li>Process inquiries and schedule appointments.</li>
          <li>Personalize your experience and recommend relevant superbikes.</li>
          <li>Improve our website and customer service.</li>
          <li>Send promotional emails about new models or special events (you may unsubscribe at any time).</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. Data Security</h2>
        <p>
          We implement a variety of security measures, including SSL encryption and restricted employee access, to maintain the safety of your personal information. However, no data transmission over the Internet can be guaranteed to be 100% secure.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage
