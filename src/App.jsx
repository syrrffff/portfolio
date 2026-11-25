import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#050810] text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
      </main>
      <Contact />
    </div>
  );
}

export default App;