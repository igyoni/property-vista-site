import React from 'react';
import { neighborhoods } from '../data/mockData';
import { Map, Footprints, Bus, Home } from 'lucide-react';

const NeighborhoodGuides = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2 block">Area Guides</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">Explore Neighborhoods</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {neighborhoods.map((n) => (
            <div key={n.id} className="group relative h-[500px] rounded-[2.5rem] overflow-hidden cursor-pointer">
              <img 
                src={n.image} 
                alt={n.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80" />
              
              <div className="absolute bottom-0 p-8 w-full">
                <h3 className="text-3xl font-bold text-white mb-2">{n.name}</h3>
                <p className="text-white/80 mb-6 line-clamp-2">{n.description}</p>
                
                <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                  <div className="text-center">
                    <Footprints className="mx-auto text-indigo-300 mb-1" size={20} />
                    <div className="text-lg font-bold text-white">{n.stats.walkScore}</div>
                    <div className="text-[10px] uppercase text-white/60">Walk</div>
                  </div>
                  <div className="text-center">
                    <Bus className="mx-auto text-indigo-300 mb-1" size={20} />
                    <div className="text-lg font-bold text-white">{n.stats.transitScore}</div>
                    <div className="text-[10px] uppercase text-white/60">Transit</div>
                  </div>
                  <div className="text-center">
                    <Home className="mx-auto text-indigo-300 mb-1" size={20} />
                    <div className="text-lg font-bold text-white">${(n.stats.medianPrice / 1000000).toFixed(1)}M</div>
                    <div className="text-[10px] uppercase text-white/60">Median</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodGuides;