import React from 'react';
import type { Product } from '../types';
import { HeartIcon } from './icons/Icons';
import { useAppContext } from '../contexts/AppContext';

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isFeatured = false }) => {
  const { 
    addToCart, 
    toggleWishlist, 
    isProductInWishlist, 
    setViewedProduct 
  } = useAppContext();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };
  
  const inWishlist = isProductInWishlist(product.id);

  return (
    <div className="group relative overflow-hidden bg-stone-100 shadow-sm rounded-sm">
      {isFeatured && (
        <div className="absolute top-2 -left-10 z-20">
          <div className="bg-amber-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-12 transform -rotate-45">
            Featured
          </div>
        </div>
      )}
      <button 
        onClick={() => setViewedProduct(product)}
        className="absolute inset-0 z-10"
        aria-label={`View details for ${product.name}`}
      >
        <span className="sr-only">View details for {product.name}</span>
      </button>

      <div className="aspect-w-3 aspect-h-4">
        <img
          src={product.imageUrls[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-125"
        />
      </div>

      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-20 p-2 rounded-full transition-all duration-300 ${inWishlist ? 'bg-red-500 text-white' : 'bg-white/70 text-stone-800 backdrop-blur-sm hover:bg-white'}`}
        aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <HeartIcon />
      </button>

      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300"></div>
      
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
        <p className="text-xs uppercase tracking-wider text-amber-300">{product.category}</p>
        <h3 className="text-lg font-serif font-medium truncate">{product.name}</h3>
        <p className="text-base">${product.price.toFixed(2)}</p>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 z-20">
        <div className="flex flex-col items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={() => setViewedProduct(product)}
            className="bg-white/90 backdrop-blur-sm text-stone-900 font-semibold py-2 w-36 text-center hover:bg-amber-300 transition-all duration-300"
            aria-label={`Quick view ${product.name}`}
          >
            Quick View
          </button>
          <button 
            onClick={handleAddToCart}
            className="bg-amber-600 text-white font-semibold py-2 w-36 text-center hover:bg-amber-500 transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;