/**
 * App - главный компонент Веломастерской "Велозар"
 * © 2024 Igor Silin
 */

import React from 'react';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import ServicesOfferSection from './components/ServicesOfferSection/ServicesOfferSection';
import ClientsSection from './components/ClientsSection/ClientsSection';
import ServicesSection from './components/ServicesSection/ServicesSection';
import BikeRentalSection from './components/BikeRentalSection/BikeRentalSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <ServicesOfferSection />
        <ClientsSection />
        <ServicesSection />
        <BikeRentalSection />
      </main>
    </div>
  );
}

export default App;
