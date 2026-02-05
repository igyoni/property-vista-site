import React from 'react';
import { Star, Phone, Mail, Award } from 'lucide-react';
import { agents } from '../data/mockData';

const AgentProfiles = () => {
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2 block">Our Experts</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Meet Our Dedicated Agents</h2>
          </div>
          <button className="text-indigo-600 font-bold flex items-center gap-2 group">
            View All Agents <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="relative mb-6">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src={agent.image} alt={agent.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="absolute -bottom-4 right-4 bg-white p-2 rounded-xl shadow-lg flex items-center gap-1">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span className="font-bold text-gray-900">{agent.rating}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
              <p className="text-indigo-600 font-medium text-sm mb-4">{agent.role}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {agent.specialties.map((spec) => (
                  <span key={spec} className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-md">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
                  <Phone size={18} />
                </button>
                <button className="flex items-center justify-center gap-2 p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
                  <Mail size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentProfiles;