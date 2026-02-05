import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchFilters from './components/SearchFilters';
import PropertyCard from './components/PropertyCard';
import MapSection from './components/MapSection';
import MortgageCalculator from './components/MortgageCalculator';
import AgentProfiles from './components/AgentProfiles';
import NeighborhoodGuides from './components/NeighborhoodGuides';
import MarketTrends from './components/MarketTrends';
import Testimonials from './components/Testimonials';
import PropertyComparison from './components/PropertyComparison';
import Footer from './components/Footer';
import { properties } from './data/mockData';
import { Property } from './types';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [comparedProperties, setComparedProperties] = useState<Property[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const handleAddToCompare = (property: Property) => {
    if (comparedProperties.find(p => p.id === property.id)) {
      setComparedProperties(comparedProperties.filter(p => p.id !== property.id));
      return;
    }
    if (comparedProperties.length >= 3) {
      alert('You can only compare up to 3 properties.');
      return;
    }
    setComparedProperties([...comparedProperties, property]);
    setIsComparisonOpen(true);
  };

  const handleRemoveFromCompare = (id: string) => {
    setComparedProperties(comparedProperties.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />
        <SearchFilters />
        
        {/* Listings Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2 block">Available Homes</span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">Featured Listings</h2>
              </div>
              <p className="text-gray-500 max-w-sm">
                Explore our curated selection of high-end properties in the most desirable locations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property, idx) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <PropertyCard 
                    property={property} 
                    onCompare={handleAddToCompare}
                  />
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200">
                Browse All Properties
              </button>
            </div>
          </div>
        </section>

        <MapSection />

        <section className="py-20">
          <div className="container mx-auto px-4">
            <MortgageCalculator />
          </div>
        </section>

        <NeighborhoodGuides />
        
        <MarketTrends />

        <AgentProfiles />

        <Testimonials />

        {/* Floating Compare Bar */}
        <AnimatePresence>
          {comparedProperties.length > 0 && !isComparisonOpen && (
            <motion.div 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
            >
              <button 
                onClick={() => setIsComparisonOpen(true)}
                className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <div className="flex -space-x-2">
                  {comparedProperties.map((p) => (
                    <img key={p.id} src={p.image} className="w-8 h-8 rounded-full border-2 border-indigo-600 object-cover" />
                  ))}
                </div>
                <span>Compare {comparedProperties.length} Properties</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {isComparisonOpen && (
          <PropertyComparison 
            properties={comparedProperties}
            onClose={() => setIsComparisonOpen(false)}
            onRemove={handleRemoveFromCompare}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;