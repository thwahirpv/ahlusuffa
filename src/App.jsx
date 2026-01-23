import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/shared/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Leadership from './components/Leadership';
import Curriculum from './components/Curriculum';
import Admissions from './components/Admissions';
import Location from './components/Location';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/shared/Footer';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="font-sans bg-brand-light min-h-screen">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Curriculum />
              <Gallery />
              <Location />
              <Leadership />
              <Testimonials />
              <Admissions />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
