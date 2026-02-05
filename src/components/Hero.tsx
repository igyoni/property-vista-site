import React from 'react';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 scale-105 animate-pulse-slow"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
          Find Your Next <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-100">Dream Living</span> Space
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md">
          The most complete platform for buying, renting and selling properties with confidence.
        </p>

        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 shadow-2xl">
          <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2">
            <div className="flex-1 w-full flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-100 py-3 md:py-0">
              <MapPin className="text-indigo-600 mr-2" size={20} />
              <input 
                type="text" 
                placeholder="Where do you want to live?" 
                className="w-full bg-transparent focus:outline-none text-gray-800 placeholder-gray-400 font-medium"
              />
            </div>
            
            <div className="flex-1 w-full flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-100 py-3 md:py-0">
              <select className="w-full bg-transparent focus:outline-none text-gray-800 font-medium cursor-pointer appearance-none">
                <option>Property Type</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Condo</option>
                <option>Luxury</option>
              </select>
            </div>

            <div className="flex-1 w-full flex items-center px-4 py-3 md:py-0">
              <select className="w-full bg-transparent focus:outline-none text-gray-800 font-medium cursor-pointer appearance-none">
                <option>Price Range</option>
                <option>$500k - $1M</option>
                <option>$1M - $3M</option>
                <option>$3M+</option>
              </select>
            </div>

            <button className="w-full md:w-auto bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-8 text-white/80">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">12k+</div>
            <div className="text-sm">Properties</div>
          </div>
          <div className="h-10 w-px bg-white/20" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">500+</div>
            <div className="text-sm">Agents</div>
          </div>
          <div className="h-10 w-px bg-white/20" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">100+</div>
            <div className="text-sm">Cities</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;