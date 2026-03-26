import React, { useEffect } from 'react';
import Hero from './components/Hero';
import DetailsPrice from './components/DetailsPrice';
import AnatomyGrid from './components/AnatomyGrid';
import TechSpecs from './components/TechSpecs';
import Warranty from './components/Warranty';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      {/* Cinematic Hero - No Buttons */}
      <Hero />
      
      {/* Details & Price Section that appears after scrolling past Hero */}
      <DetailsPrice />
      
      {/* The Anatomy Section */}
      <AnatomyGrid />
      
      {/* Tech Specs wrapped in scroll reveal */}
      <TechSpecs />
      
      <Warranty />
      
      <Footer />
    </div>
  );
}

export default App;
