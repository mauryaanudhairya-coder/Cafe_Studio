
import React, { useState, useEffect } from 'react';
import { CoffeeIcon } from './icons/CoffeeIcon';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-cream/95 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="flex items-center space-x-2">
          <CoffeeIcon className="w-8 h-8 text-brand-brown" />
          <span className="text-xl font-bold font-serif text-brand-brown tracking-wider">The Artisan Roast</span>
        </a>
        <nav className="hidden md:flex space-x-8">
          <a href="#home" className="text-brand-brown hover:text-brand-tan transition-colors duration-300 font-medium">Home</a>
          <a href="#menu" className="text-brand-brown hover:text-brand-tan transition-colors duration-300 font-medium">Menu</a>
          <a href="#about" className="text-brand-brown hover:text-brand-tan transition-colors duration-300 font-medium">About</a>
          <a href="#gallery" className="text-brand-brown hover:text-brand-tan transition-colors duration-300 font-medium">Gallery</a>
          <a href="#contact" className="text-brand-brown hover:text-brand-tan transition-colors duration-300 font-medium">Contact</a>
        </nav>
        {/* Mobile menu could be added here */}
      </div>
    </header>
  );
};

export default Header;
