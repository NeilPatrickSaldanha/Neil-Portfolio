import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ParticleBackground from '../components/ParticleBackground';

const Home = () => {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero>
        <ParticleBackground />
      </Hero>
    </main>
  );
};

export default Home;