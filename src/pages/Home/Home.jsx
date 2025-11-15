import React from 'react';
import Hero from '../../sections/Hero';
import FeaturedProducts from '../../sections/FeaturedProducts';
import Story from '../../sections/Story';
import CoffeeCollections from '../../sections/CoffeeCollections';
import Newsletter from '../../sections/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Story />
      <CoffeeCollections />
      <Newsletter />
    </>
  );
}
