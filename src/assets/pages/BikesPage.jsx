import React from 'react';
import BikeCard from '../../components/bikes/BikeCard';
import { superbikeData } from '../../data/bikes'; 
import './BikesPage.css'; 

const BikesPage = () => {
  return (
    <div className="bikes-page">
      <header className="page-header">
        <h1>The Superbike Collection 🏍️</h1>
        <p className="subtitle">
          Explore the world's most powerful machines from Kawasaki, BMW, Ducati, and more.
        </p>
      </header>

      
      <section className="bike-grid-container">
        {superbikeData.map(bike => (
          <BikeCard 
            key={bike.id} 
            bike={bike} 
            
            linkTo={`/bikes/${bike.id}`} 
          />
        ))}
      </section>

      <div className="collection-footer">
          <p>Ready to ride? Contact us to schedule a viewing or test ride.</p>
          <button className="btn-cta">Inquire Today</button>
      </div>
    </div>
  );
};

export default BikesPage
