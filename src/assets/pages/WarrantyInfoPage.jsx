import React from 'react';
import './LegalPage.css';

const WarrantyInfoPage = () => {
  return (
    <div className="legal-page">
      <h1>Warranty Information</h1>
      <p className="last-updated">Please review the specific warranty provided by the original manufacturer.</p>

      <section className="legal-section">
        <h2>1. New Superbike Warranty</h2>
        <p>
          All new superbikes sold by APEX MOTORS are covered by the **Original Manufacturer's Warranty**. This typically includes a limited warranty covering parts and labor against defects in materials and workmanship for a period of 24 months (or a specified mileage), effective from the date of purchase.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Exclusions</h2>
        <p>The warranty does NOT cover:</p>
        <ul>
          <li>Normal wear and tear (tires, brake pads, clutches).</li>
          <li>Damage resulting from misuse, accident, or racing (track use may void certain warranties).</li>
          <li>Alterations or modifications not approved by the manufacturer.</li>
          <li>Cosmetic damage.</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. Warranty Claims</h2>
        <p>
          To initiate a warranty claim, you must bring the motorcycle to an authorized manufacturer dealership (including APEX MOTORS) with proof of purchase and a complete service record.
        </p>
      </section>
    </div>
  );
};

export default WarrantyInfoPage;