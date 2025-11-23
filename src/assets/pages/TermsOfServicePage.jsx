import React from 'react';
import './LegalPage.css';

const TermsOfServicePage = () => {
  return (
    <div className="legal-page">
      <h1>Terms of Service</h1>
      <p className="last-updated">Effective Date: January 1, 2025</p>

      <section className="legal-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Intellectual Property Rights</h2>
        <p>
          All content, including text, graphics, logos, and superbike images, are the exclusive property of APEX MOTORS or its manufacturers and are protected by international copyright laws. Unauthorized use of materials appearing on this site is strictly prohibited.
        </p>
      </section>

      <section className="legal-section">
        <h2>3. Limitation of Liability</h2>
        <p>
          APEX MOTORS shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or the inability to use the services or products offered through this site. Prices and availability are subject to change without notice.
        </p>
      </section>
    </div>
  );
};

export default TermsOfServicePage
