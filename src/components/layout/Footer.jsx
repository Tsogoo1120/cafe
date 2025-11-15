import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../config/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-light mb-4 text-black">{site.brand}</h3>
            <p className="text-gray-600 text-sm font-light leading-relaxed">
              Specialty coffee roastery in the heart of the city.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-light mb-4 text-sm uppercase tracking-wider text-black">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Coffee
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Equipment
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Wholesale
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-light mb-4 text-sm uppercase tracking-wider text-black">About</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-600 hover:text-black transition-colors text-sm font-light">
                  Visit Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-light mb-4 text-sm uppercase tracking-wider text-black">Location</h4>
            <ul className="space-y-2 text-gray-600 text-sm font-light">
              <li>{site.location}</li>
              <li>Ulaanbaatar, Mongolia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm font-light">© {currentYear} {site.brand}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/" className="text-gray-500 hover:text-black transition-colors text-sm font-light">
              Privacy
            </Link>
            <Link to="/" className="text-gray-500 hover:text-black transition-colors text-sm font-light">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
