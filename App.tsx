
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-cream">
      <Header />
      <main>
        <Hero />
        <Menu />
        <About />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;
