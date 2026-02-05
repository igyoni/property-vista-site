import React from 'react';
import { Home, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Home size={24} />
              </div>
              <span className="text-2xl font-bold">LUXE<span className="text-indigo-400">REALTY</span></span>
            </div>
            <p className="text-gray-400 mb-8">
              Redefining the real estate experience through innovation, transparency, and expert guidance since 2010.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['Search Properties', 'About Us', 'Our Agents', 'Virtual Tours', 'Careers', 'Contact'].map((link) => (
                <li key={link}><a href="#" className="hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Property Types</h4>
            <ul className="space-y-4 text-gray-400">
              {['Luxury Villas', 'Modern Apartments', 'Family Houses', 'Townhouses', 'Penthouse Suites', 'Commercial'].map((link) => (
                <li key={link}><a href="#" className="hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3">
                <MapPin className="text-indigo-400 shrink-0" size={20} />
                <span>123 Realty Plaza, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-indigo-400 shrink-0" size={20} />
                <span>+1 (555) 000-1234</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-indigo-400 shrink-0" size={20} />
                <span>info@luxerealty.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm text-center md:text-left">
          <p>© 2024 LuxeRealty. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;