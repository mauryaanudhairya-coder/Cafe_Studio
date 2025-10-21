
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-brown">{title}</h2>
      <p className="text-lg text-brand-tan mt-2">{subtitle}</p>
      <div className="w-24 h-1 bg-brand-light-tan mx-auto mt-4 rounded"></div>
    </div>
  );
};

export default SectionTitle;
