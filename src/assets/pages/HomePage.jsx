import React from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../../components/common/HeroBanner';
import BikeCard from '../../components/bikes/BikeCard';
import { superbikeData } from '../../data/bikes';
import './HomePage.css';

const HomePage = () => {
  const featuredBikes = superbikeData
    .filter(bike => ['kawasaki-h2r', 'ducati-panigale-v4s', 'bmw-m1000rr', 'aprilia-rsv4-factory'].includes(bike.id))
    .slice(0, 4);

  return (
    <div className="home-page">


      <HeroBanner
        title="Experience Superbike Velocity."
        subtitle="The ultimate collection of track-bred performance and luxury."
        ctaText="View All Models"
        ctaLink="/bikes"
      />


      <section className="featured-section">
        <h2>The Featured Hyper-Machines</h2>
        <div className="featured-bike-grid">
          {featuredBikes.map(bike => (
            <BikeCard
              key={bike.id}
              bike={bike}
              linkTo={`/bikes/${bike.id}`}
            />
          ))}
        </div>

        
        <div className="view-all-cta">
          <Link to="/bikes" className="btn-view-all">
            Browse Full Collection Models →
          </Link>
        </div>
      </section>

      
      <section className="promo-section">
        <h3>Why Choose APEX Motors?</h3>
        <ul>
          <li>Exclusive Inventory of 200+ HP Bikes</li>
          <li>Expert Service & Customization</li>
          <li>Track-Day Support Packages</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage
