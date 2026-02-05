import React, { useState, useEffect } from 'react';
import { Home, Search, Heart, User, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Home size={24} />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
            LUXE<span className="text-indigo-600">REALTY</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Buy', 'Rent', 'Sell', 'Agents', 'News'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-indigo-600' : 'text-white/90 hover:text-white'}`}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${isScrolled ? 'text-gray-600' : 'text-white'}`}>
            <Heart size={20} />
          </button>
          <button className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all ${isScrolled ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white text-gray-900 hover:bg-gray-100'}`}>
            <User size={18} />
            <span>Sign In</span>
          </button>
        </div>

        <button 
          className="md:hidden text-gray-900 bg-white/10 p-2 rounded-lg"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className={isScrolled ? 'text-gray-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t p-4 flex flex-col gap-4 shadow-xl">
          {['Buy', 'Rent', 'Sell', 'Agents', 'News'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-800 font-medium py-2">
              {item}
            </a>
          ))}
          <button className="bg-indigo-600 text-white py-3 rounded-xl font-bold">Sign In</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;