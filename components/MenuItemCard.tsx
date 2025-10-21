
import React from 'react';
import type { MenuItem } from '../types';
import { PastryIcon } from './icons/PastryIcon';

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-brand-tan">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-serif font-bold text-brand-brown pr-4">{item.name}</h3>
        <span className="text-xl font-bold text-brand-tan whitespace-nowrap">{item.price}</span>
      </div>
      <p className="text-gray-600 text-sm">
        {item.description}
      </p>
    </div>
  );
};

export default MenuItemCard;
