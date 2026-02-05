import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, Check } from 'lucide-react';

const SearchFilters = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="bg-white border-b border-gray-100 sticky top-[72px] z-40 py-4 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {['All', 'Houses', 'Apartments', 'Condos', 'Luxury', 'New'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0">
            {[
              { label: 'Price Range', value: 'Any' },
              { label: 'Beds & Baths', value: '2+ Beds' },
              { label: 'More Filters', icon: SlidersHorizontal }
            ].map((filter, idx) => (
              <button
                key={idx}
                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:border-indigo-600 hover:bg-indigo-50 transition-all whitespace-nowrap"
              >
                {filter.icon && <filter.icon size={16} />}
                {filter.label}
                {filter.value && <span className="text-indigo-600 ml-1">{filter.value}</span>}
                {!filter.icon && <ChevronDown size={14} className="text-gray-400" />}
              </button>
            ))}
            
            <div className="h-8 w-px bg-gray-200 mx-2 hidden lg:block" />
            
            <select className="bg-transparent border-none text-sm font-bold text-gray-700 focus:outline-none cursor-pointer">
              <option>Sort by: Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Popularity</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;