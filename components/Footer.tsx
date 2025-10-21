
import React from 'react';
import { CoffeeIcon } from './icons/CoffeeIcon';
import { TwitterIcon, InstagramIcon, FacebookIcon } from './icons/SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-brown text-brand-cream py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center items-center mb-6">
          <CoffeeIcon className="w-10 h-10 text-brand-cream" />
          <h3 className="text-2xl font-serif ml-3">The Artisan Roast</h3>
        </div>
        <p className="mb-2">123 Coffee Lane, Brewtown, CA 90210</p>
        <p className="mb-2">Email: <a href="mailto:contact@artisanroast.com" className="hover:text-brand-tan transition-colors">contact@artisanroast.com</a></p>
        <p className="mb-6">Phone: (555) 123-4567</p>
        
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-brand-cream hover:text-brand-tan transition-colors"><TwitterIcon /></a>
          <a href="#" className="text-brand-cream hover:text-brand-tan transition-colors"><InstagramIcon /></a>
          <a href="#" className="text-brand-cream hover:text-brand-tan transition-colors"><FacebookIcon /></a>
        </div>

        <div className="border-t border-brand-tan/30 pt-6">
          <p className="text-sm text-brand-light-tan">&copy; {new Date().getFullYear()} The Artisan Roast. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
