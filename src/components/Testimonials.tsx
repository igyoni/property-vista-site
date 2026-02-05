import React from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';

const Testimonials = () => {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">What Our Clients Say</h2>
          <p className="text-gray-500 text-lg">We've helped thousands of families find their perfect home. Hear from some of our happy homeowners.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t) => (
            <div key={t.id} className="relative bg-gray-50 p-10 rounded-[3rem] border border-gray-100">
              <Quote className="absolute top-8 right-8 text-indigo-100" size={80} />
              <div className="relative z-10">
                <p className="text-xl text-gray-700 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-indigo-600 text-sm font-medium">{t.role}</p>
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

export default Testimonials;