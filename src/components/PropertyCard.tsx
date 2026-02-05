import React from 'react';
import { BedDouble, Bath, Square, MapPin, Heart, ArrowRightLeft, Maximize2 } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onCompare?: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onCompare }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            {property.type}
          </span>
          {property.virtualTourUrl && (
            <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
              <Maximize2 size={12} />
              3D TOUR
            </span>
          )}
        </div>
        <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-all">
          <Heart size={18} />
        </button>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="bg-white/90 backdrop-blur-sm p-2 px-3 rounded-xl">
            <div className="text-xl font-bold text-gray-900">
              ${property.price.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{property.title}</h3>
          <button 
            onClick={() => onCompare?.(property)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Compare Property"
          >
            <ArrowRightLeft size={18} />
          </button>
        </div>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin size={14} className="mr-1 shrink-0" />
          <span className="truncate">{property.address}, {property.city}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4 mt-auto">
          <div className="flex flex-col items-center text-center">
            <BedDouble size={18} className="text-indigo-600 mb-1" />
            <span className="text-xs font-bold text-gray-900">{property.beds}</span>
            <span className="text-[10px] uppercase text-gray-400 font-medium">Beds</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Bath size={18} className="text-indigo-600 mb-1" />
            <span className="text-xs font-bold text-gray-900">{property.baths}</span>
            <span className="text-[10px] uppercase text-gray-400 font-medium">Baths</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Square size={18} className="text-indigo-600 mb-1" />
            <span className="text-xs font-bold text-gray-900">{property.sqft.toLocaleString()}</span>
            <span className="text-[10px] uppercase text-gray-400 font-medium">Sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;