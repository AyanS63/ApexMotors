import React from 'react';
import { Link } from 'react-router-dom';
import './BikeCard.css';

/**
 * Renders a compact card for a single superbike.
 * @param {object} props 
 * @param {object} props.bike 
 * @param {string} props.linkTo 
 */
const BikeCard = ({ bike, linkTo }) => {
  return (
    <article className="bike-card">
      
      
      <div className="card-image-wrapper">
        <img src={bike.imageUrl} alt={`${bike.name} Superbike`} className="card-image" />
        <span className="manufacturer-tag">{bike.manufacturer}</span>
      </div>

     
      <div className="info">
        <h3 className="bike-name">{bike.name}</h3>
        <p className="specs">
          {bike.engine} | {bike.hp} HP
        </p>
        
        <div className="price-area">
            <span className="price">${bike.price.toLocaleString()}</span>
        </div>

        
        <Link to={linkTo} className="btn-details">
          View Details →
        </Link>
      </div>
    </article>
  );
};


export default BikeCard
