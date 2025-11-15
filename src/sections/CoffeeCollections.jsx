import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { coffeeCollections } from '../data/coffeeProducts';

const CoffeeCollections = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-black mb-4 tracking-tight">
            Coffee Collections
          </h2>
          <p className="text-gray-600 text-lg font-light">
            Explore our curated selections
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {coffeeCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to="/menu">
                <div className="mb-6 aspect-[4/3] bg-gray-200 overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                    {collection.name}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-normal text-black mb-2">{collection.name}</h3>
                  <p className="text-gray-600 font-light">{collection.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoffeeCollections;

