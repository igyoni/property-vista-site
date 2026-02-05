import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const MapSection = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="bg-gray-100 rounded-[3rem] h-[600px] relative overflow-hidden group shadow-inner">
          {/* Simulated Map Background */}
          <div 
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000)',
              backgroundSize: 'cover',
              filter: 'grayscale(100%) brightness(0.9) contrast(1.2)'
            }}
          />
          
          {/* Simulated Map Markers */}
          {[
            { top: '30%', left: '40%', price: '$2.4M' },
            { top: '50%', left: '60%', price: '$1.8M' },
            { top: '20%', left: '70%', price: '$4.2M' },
            { top: '70%', left: '30%', price: '$0.9M' },
            { top: '40%', left: '20%', price: '$3.1M' },
          ].map((marker, idx) => (
            <div 
              key={idx}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 animate-bounce-slow"
              style={{ top: marker.top, left: marker.left }}
            >
              <div className="bg-indigo-600 text-white font-bold px-3 py-1.5 rounded-full shadow-lg border-2 border-white text-sm whitespace-nowrap hover:scale-110 transition-transform cursor-pointer">
                {marker.price}
              </div>
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-indigo-600 mx-auto" />
            </div>
          ))}

          {/* Map Controls */}
          <div className="absolute top-6 right-6 flex flex-col gap-2">
            <button className="bg-white p-3 rounded-2xl shadow-xl text-gray-700 hover:text-indigo-600 transition-all font-bold">
              +
            </button>
            <button className="bg-white p-3 rounded-2xl shadow-xl text-gray-700 hover:text-indigo-600 transition-all font-bold">
              -
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96">
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-indigo-600 p-2 rounded-xl text-white">
                  <Navigation size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Map View</h4>
                  <p className="text-xs text-gray-500">Showing 158 properties in Los Angeles</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 text-white py-2 rounded-xl text-sm font-bold">Show List</button>
                <button className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-xl text-sm font-bold">Filters</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSection;