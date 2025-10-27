import React from 'react';
import HeroSection from './HeroSection';
import ProductCarousel from './ProductCarousel';
import SmartFeatureSection from './SmartFeaturesSection';

const Home = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProductCarousel />
      <SmartFeatureSection />
    </div>
  );
};

export default Home;
