import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Advantages from './components/Advantages';
import Process from './components/Process';
import Calculator from './components/Calculator'; // ✅ Yangi qo'shildi
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Advantages />
      <Process />
      <Calculator /> {/* ✅ Yangi qo'shildi */}
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;