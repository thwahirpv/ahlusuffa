import React from 'react';
import Navbar from './components/shared/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Leadership from './components/Leadership';
import Curriculum from './components/Curriculum';
import Location from './components/Location';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/shared/Footer';

function App() {
  return (
    <div className="font-sans bg-brand-light min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Leadership />
        <Curriculum />
        <Location />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
