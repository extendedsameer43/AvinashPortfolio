import React from 'react';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Expertise from './components/Expertise/Expertise';
import WorkExperience from './components/WorkExperience/WorkExperience';
import Portfolio from './components/Portfolio/Portfolio';
import CallToAction from './components/CallToAction/CallToAction';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Expertise />
      <WorkExperience />
      <Portfolio />
      <CallToAction />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
