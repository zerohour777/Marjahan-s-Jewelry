

import React from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

interface FeaturedProductsProps {
  products: Product[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-stone-800 mb-2">Our Featured Pieces</h2>
          <p className="text-stone-600">Handpicked selections for the discerning eye.</p>
          <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} isFeatured={true} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;