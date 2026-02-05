import React from 'react';
import { X, Check, Minus } from 'lucide-react';
import { Property } from '../types';

interface PropertyComparisonProps {
  properties: Property[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

const PropertyComparison: React.FC<PropertyComparisonProps> = ({ properties, onClose, onRemove }) => {
  if (properties.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-[2rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">Property Comparison</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-6 font-semibold text-gray-500 w-1/4">Features</th>
                {properties.map((p) => (
                  <th key={p.id} className="p-6 relative group">
                    <button 
                      onClick={() => onRemove(p.id)}
                      className="absolute top-2 right-2 p-1 bg-red-100 text-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                    <img src={p.image} className="w-full h-32 object-cover rounded-xl mb-3" />
                    <div className="font-bold text-gray-900 truncate">{p.title}</div>
                  </th>
                ))}
                {properties.length < 3 && (
                  <th className="p-6 bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-xl">
                    <div className="text-center text-gray-400">
                      <div className="text-sm">Add another to compare</div>
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-6 font-semibold text-gray-600">Price</td>
                {properties.map(p => <td key={p.id} className="p-6 font-bold text-indigo-600">${p.price.toLocaleString()}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-600">Living Area</td>
                {properties.map(p => <td key={p.id} className="p-6">{p.sqft.toLocaleString()} sqft</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-600">Bed / Bath</td>
                {properties.map(p => <td key={p.id} className="p-6">{p.beds} Beds / {p.baths} Baths</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-600">Type</td>
                {properties.map(p => <td key={p.id} className="p-6">{p.type}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-600">Year Built</td>
                {properties.map(p => <td key={p.id} className="p-6">{p.yearBuilt}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-600">Amenities</td>
                {properties.map(p => (
                  <td key={p.id} className="p-6">
                    <div className="flex flex-wrap gap-1">
                      {p.amenities.slice(0, 3).map(a => (
                        <span key={a} className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{a}</span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-gray-50 border-t flex justify-end">
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
            Contact for Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyComparison;