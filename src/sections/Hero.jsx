import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
      {/* Large Hero Image Background */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-b from-gray-100 to-white">
          {/* Placeholder for hero image - replace with actual image */}
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-lg">
            Hero Image
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-black mb-6 tracking-tight">
            Raccoon City
            <br />
            Coffee
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto font-light">
            Specialty coffee roasted fresh daily. Crafted with care, served with passion.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/menu">
              <Button variant="default" size="lg" className="font-normal">
                Shop Coffee
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="font-normal">
                Our Story
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

