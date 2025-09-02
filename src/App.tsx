import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import FacadeSection from './components/FacadeSection';
import Programs from './components/Programs';
import Philosophy from './components/Philosophy';
import Workouts from './components/Workouts';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <FacadeSection />
      <Programs />
      <Philosophy />
      <Workouts />
      <AboutUs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;