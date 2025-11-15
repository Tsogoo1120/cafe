import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { site } from '../../config/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-6">
        <Link to="/" className="text-xl font-light tracking-wide">
          <span className={scrolled ? 'text-black' : 'text-black'}>
            {site.brand}
          </span>
        </Link>
        <ul className="flex gap-8 items-center">
          {site.menuLinks.map((m) => (
            <li key={m.href}>
              <Link
                to={m.href}
                className={`text-sm font-light transition-colors ${
                  scrolled ? 'text-black hover:text-gray-600' : 'text-black hover:text-gray-600'
                }`}
              >
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
