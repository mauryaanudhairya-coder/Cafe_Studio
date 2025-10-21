
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=225')" }}>
      <div className="bg-black bg-opacity-40 p-10 rounded-lg text-center backdrop-blur-sm">
        <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-4 leading-tight">
          Where Every Cup is a Masterpiece
        </h1>
        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Experience the perfect blend of tradition and innovation in every sip.
        </p>
        <a href="#menu" className="bg-brand-tan text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-brown transition-all duration-300 transform hover:scale-105">
          Explore Our Menu
        </a>
      </div>
    </section>
  );
};

export default Hero;
