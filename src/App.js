import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Recognition from './components/Recognition';
import Interests from './components/Interests';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="page-gradient" aria-hidden />
      <div className="decor-grid" aria-hidden />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Recognition />
      <Interests />
      <Footer />
    </div>
  );
}

export default App;
