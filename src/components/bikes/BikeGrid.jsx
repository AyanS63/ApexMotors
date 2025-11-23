import React from 'react';
import BikeCard from './BikeCard';
import './BikeGrid.css';

/**
 * Renders a grid container for a list of superbike cards.
 * @param {object} props 
 * @param {Array<object>} props.bikes 
 */
const BikeGrid = ({ bikes }) => {
  if (!bikes || bikes.length === 0) {
    return (
      <div className="empty-grid-message">
        <p>No superbikes found matching your criteria. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="bike-grid">
      {bikes.map(bike => (
        <BikeCard
          key={bike.id}
          bike={bike}
          linkTo={`/bikes/${bike.id}`}
        />
      ))}
    </div>
  );
};


export default BikeGrid
