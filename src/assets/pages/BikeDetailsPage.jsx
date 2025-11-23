import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { superbikeData } from '../../data/bikes';
import './BikeDetailsPage.css';

const BikeDetailsPage = () => {
  
  const { bikeId } = useParams();
  const navigate = useNavigate();

  
  const bike = superbikeData.find(b => b.id === bikeId);

  
  if (!bike) {
    return (
        <div className="bike-not-found">
            <h1>404 - Superbike Not Found</h1>
            <p>The model ID "{bikeId}" does not exist in our collection.</p>
            <button onClick={() => navigate('/bikes')} className="btn-back">
                ← Go to Bikes Collection
            </button>
        </div>
    );
  }

  
  return (
    <div className="bike-details-page">
      <button onClick={() => navigate(-1)} className="btn-back-nav">
          ← Back to Collection
      </button>
      
      <section className="bike-header-info">
        <h1 className="bike-name">{bike.manufacturer} {bike.name}</h1>
        <p className="price-tag">${bike.price.toLocaleString()}</p>
      </section>

      <div className="bike-content-layout">
        
        <div className="image-container">
          
          <img 
            src={bike.imageUrl.replace('600x400', '900x600')} 
            alt={bike.name} 
          />
        </div>
        
        <div className="details-container">
          <h2>Overview</h2>
          <p className="bike-description">{bike.description}</p>
          
          <div className="spec-list-grid">
            <h3>Key Specifications</h3>
            <ul>
              <li><span>Engine:</span> {bike.engine}</li>
              <li><span>Horsepower:</span> {bike.hp} HP</li>
              <li><span>Torque:</span> {bike.torque}</li>
              <li><span>Top Speed:</span> {bike.topSpeed}</li>
              <li><span>Manufacturer:</span> {bike.manufacturer}</li>
            </ul>
          </div>

          <div className="color-options">
            <h3>Available Colors</h3>
            <div className="color-chips">
              {bike.colors.map(color => (
                <span key={color} className="color-chip">{color}</span>
              ))}
            </div>
          </div>
          
          <button className="btn-inquire primary-cta">
            INQUIRE NOW & BOOK TEST RIDE
          </button>
        </div>
      </div>
    </div>
  );
};

export default BikeDetailsPage
