import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import { useAppContext } from '../contexts/AppContext';

interface WishlistPageProps {
  products: Product[];
}

const WishlistPage: React.FC<WishlistPageProps> = ({ products }) => {
  const { wishlist, user, openAuthModal, navigateTo } = useAppContext();
  
  if (!user) {
    return (
       <div className="text-center py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif text-stone-700">Please Login to View Your Wishlist</h2>
          <p className="text-stone-500 mt-2 mb-6">Create an account or login to save the pieces you love.</p>
          <button 
            onClick={() => openAuthModal('login')}
            className="bg-amber-600 text-white font-semibold py-3 px-8 hover:bg-amber-500 transition-colors duration-300"
          >
            Login / Sign Up
          </button>
        </div>
      </div>
    );
  }
  
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif text-stone-800 mb-2">My Wishlist</h1>
          <p className="text-stone-600">Your favorite pieces, all in one place.</p>
          <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-4"></div>
        </div>

        {wishlistedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
             <h3 className="text-2xl font-serif text-stone-700">Your Wishlist is Empty</h3>
             <p className="text-stone-500 mt-2 mb-6">Explore our collections and add your favorite items by clicking the heart icon.</p>
             <button
                onClick={() => navigateTo('shop')}
                className="bg-amber-600 text-white font-semibold py-3 px-8 hover:bg-amber-500 transition-colors duration-300"
             >
                Start Shopping
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
