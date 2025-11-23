import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="superbike-header">
      <div className="logo">
       
        <Link to="/">APEX MOTORS</Link>
      </div>
      <nav className="nav-menu">
        <ul className="nav-links">
          
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/bikes">Bikes</NavLink></li>
          
          <li><NavLink to="/contact">Contact</NavLink></li> 
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
      </nav>
      <div className="nav-actions">
        <button className="btn-cta-header">Book a Test Ride</button>
      </div>
    </header>
  );
};

export default Header
