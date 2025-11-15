import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { featuredCoffees } from '../data/coffeeProducts';

const FeaturedProducts = () => {
  const featured = featuredCoffees.filter(coffee => coffee.featured).slice(0, 3);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-black mb-4 tracking-tight">
            Featured Coffees
          </h2>
          <p className="text-gray-600 text-lg font-light">
            Carefully selected and roasted to perfection
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {featured.map((coffee, index) => (
            <motion.div
              key={coffee.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to="/menu">
                <div className="mb-6 aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={coffee.image}
                    alt={coffee.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                    {coffee.name}
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-normal text-black">{coffee.name}</h3>
                  <p className="text-sm text-gray-600 font-light">{coffee.origin}</p>
                  <p className="text-sm text-gray-500 font-light italic">{coffee.notes}</p>
                  <p className="text-lg font-normal text-black mt-4">{coffee.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/menu">
            <button className="text-black border-b border-black pb-1 font-light hover:opacity-70 transition-opacity">
              View All Coffees →
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

