
import React from 'react';
import SectionTitle from './SectionTitle';

const galleryImages = [
  '102', '20', '225', '367', '431', '685'
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-6">
        <SectionTitle title="Moments at The Roast" subtitle="A Glimpse of Our World" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((id, index) => (
            <div key={id} className="overflow-hidden rounded-lg shadow-lg group">
              <img
                src={`https://picsum.photos/600/600?image=${id}`}
                alt={`Cafe gallery image ${index + 1}`}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
