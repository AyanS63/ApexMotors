import React from 'react';
import { Link } from 'react-router-dom';
import './HeroBanner.css';
import h2rimg from '../../assets/kawasaki-h2r.jpg';
import { superbikeData } from '../../data/bikes'; 

const HeroBanner = ({ title, subtitle, ctaText, ctaLink }) => {
  
  const backgroundBikeIds = [
    'kawasaki-h2r',        
    'ducati-panigale-v4s', 
    'bmw-s1000rr',         
    'yamaha-r1m'           
  ];

  
  const backgroundBikes = backgroundBikeIds
    .map(id => superbikeData.find(bike => bike.id === id))
    .filter(Boolean); 

  return (
    <div className="hero-banner">
      

      <div className="hero-background-images">
        {backgroundBikes.map((bike, index) => (
          <img 
            key={bike.id} 
            src={bike.imageUrl} 
            alt={`Superbike ${bike.name} Background`} 
            className={`hero-bg-img img-${index + 1}`} 
          />
        ))}
      </div>
      
     
      <div className="hero-overlay"></div>
      
     
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
        
        {ctaLink && (
          <Link to={ctaLink} className="btn-hero-cta">
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
};


HeroBanner.defaultProps = {
  title: "Unleash the Power.",
  subtitle: "Find your track domination machine.",
  ctaText: "Explore Now",
  ctaLink: "/bikes"
};

export default HeroBanner;