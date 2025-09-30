import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx'; // <-- Import
import Footer from './components/Footer.jsx';   // <-- Import

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact /> {/* <-- Add Contact */}
      </main>
      <Footer /> {/* <-- Add Footer */}
    </>
  );
}

export default App;