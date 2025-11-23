import React from 'react';
import Header from './Header'; 
import Footer from './Footer'; 
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Header />
      <main className="content-area">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout
