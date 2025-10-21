
import React from 'react';
import SectionTitle from './SectionTitle';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle title="Our Story" subtitle="Passion in Every Bean" />
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/800/600?image=1060" 
              alt="Inside The Artisan Roast cafe"
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-lg text-gray-700 space-y-4">
            <p className="leading-relaxed">
              Founded in 2023, The Artisan Roast was born from a simple idea: to create a space where community, coffee, and creativity could come together. We believe that a great cup of coffee is more than just a drink; it's an experience, a ritual, a moment of peace in a busy day.
            </p>
            <p className="leading-relaxed">
              We partner with local roasters who share our commitment to quality and sustainability. Each bean is ethically sourced and roasted to perfection, ensuring that every cup we serve is a true masterpiece of flavor and aroma.
            </p>
            <p className="leading-relaxed font-semibold text-brand-brown">
              Come join us. Find your perfect blend, grab a delicious pastry, and make yourself at home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
