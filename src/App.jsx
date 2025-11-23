import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import HomePage from './assets/pages/HomePage';
import BikesPage from './assets/pages/BikesPage';
import BikeDetailsPage from './assets/pages/BikeDetailsPage';
import ContactPage from './assets/pages/ContactPage';
import AboutPage from './assets/pages/AboutPage';
import PrivacyPolicyPage from './assets/pages/PrivacyPolicyPage';
import TermsOfServicePage from './assets/pages/TermsOfServicePage';
import WarrantyInfoPage from './assets/pages/WarrantyInfoPage';


const App = () => {
  return (
    
    <Layout>
      <Routes>  
        <Route path="/" element={<HomePage />} /> 
        <Route path="/bikes" element={<BikesPage />} />  
        <Route path="/bikes/:bikeId" element={<BikeDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/warranty" element={<WarrantyInfoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
};

export default App;

const NotFoundPage = () => (
    <div style={{padding: '5rem', textAlign: 'center', color: '#ff3333'}}>
        <h1>404 | Page Not Found</h1>
        <p style={{color: '#fff'}}>The page you requested does not exist.</p>
    </div>
);