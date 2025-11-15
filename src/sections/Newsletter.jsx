import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="py-24 bg-white border-t border-gray-200">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-light text-black mb-4 tracking-tight">
            Stay Connected
          </h2>
          <p className="text-gray-600 mb-8 font-light">
            Get updates on new coffees, brewing tips, and special offers.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Handle newsletter signup
              console.log('Newsletter signup:', email);
            }}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors font-light"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-black text-white font-light hover:bg-gray-900 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;

