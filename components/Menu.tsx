
import React, { useState, useCallback } from 'react';
import type { MenuItem } from '../types';
import { generateMenu } from '../services/geminiService';
import MenuItemCard from './MenuItemCard';
import SectionTitle from './SectionTitle';

const Menu: React.FC = () => {
  const [query, setQuery] = useState<string>('specialty lattes');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateMenu = useCallback(async () => {
    if (!query) {
      setError('Please enter a menu request.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setMenuItems([]);

    try {
      const items = await generateMenu(query);
      setMenuItems(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [query]);

  return (
    <section id="menu" className="py-20 bg-brand-cream">
      <div className="container mx-auto px-6">
        <SectionTitle title="Discover Our Menu" subtitle="Powered by Gemini AI" />
        <div className="max-w-2xl mx-auto mb-12">
          <p className="text-center text-gray-600 mb-4">
            What are you in the mood for? Ask for suggestions like "iced coffee drinks", "vegan pastries", or "seasonal specials".
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'our best chocolate desserts'"
              className="flex-grow p-3 border-2 border-brand-light-tan rounded-lg focus:ring-2 focus:ring-brand-tan focus:border-brand-tan outline-none transition-shadow"
            />
            <button
              onClick={handleGenerateMenu}
              disabled={isLoading}
              className="bg-brand-brown text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Brewing Ideas...' : 'Generate Menu'}
            </button>
          </div>
        </div>

        {error && <p className="text-center text-red-500 font-semibold">{error}</p>}
        
        {isLoading && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-brown"></div>
            <p className="mt-4 text-lg">Our AI barista is crafting your menu...</p>
          </div>
        )}

        {menuItems.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <MenuItemCard key={index} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
