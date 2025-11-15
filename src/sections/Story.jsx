import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Story = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/3] bg-gray-100"
          >
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Story Image
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black tracking-tight">
              Our Story
            </h2>
            <p className="text-lg text-gray-700 font-light leading-relaxed">
              We believe in the craft of coffee. Every bean is carefully selected, 
              every roast is meticulously timed, and every cup is served with intention.
            </p>
            <p className="text-lg text-gray-700 font-light leading-relaxed">
              From our roastery in the heart of the city, we source the finest beans 
              from around the world, bringing you exceptional coffee experiences that 
              celebrate both tradition and innovation.
            </p>
            <Link to="/about">
              <button className="text-black border-b border-black pb-1 font-light hover:opacity-70 transition-opacity mt-4">
                Learn More →
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;

