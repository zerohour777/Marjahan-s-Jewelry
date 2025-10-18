import React, { useState, useEffect, useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { Product } from '../types';
import { XIcon, SearchIcon } from './icons/Icons';

interface SearchOverlayProps {
  products: Product[];
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ products }) => {
  const { isSearchOpen, closeSearch, setViewedProduct } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isSearchOpen) {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return products.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 10); // Limit results for performance
  }, [searchTerm, products]);
  
  const handleProductClick = (product: Product) => {
    setViewedProduct(product);
    closeSearch();
  };

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex flex-col p-4"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl mx-auto" onClick={e => e.stopPropagation()}>
        <div className="relative mb-4">
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for jewelry..."
            className="w-full pl-12 pr-12 py-4 text-lg bg-white border-2 border-transparent rounded-md shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
            <SearchIcon />
          </div>
          <button
            onClick={closeSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800"
            aria-label="Close search"
          >
            <XIcon />
          </button>
        </div>
        
        {searchTerm && (
          <div className="bg-white rounded-md shadow-lg max-h-[70vh] overflow-y-auto">
            {filteredProducts.length > 0 ? (
              <ul>
                {filteredProducts.map(product => (
                  <li key={product.id}>
                    <button onClick={() => handleProductClick(product)} className="w-full text-left flex items-center gap-4 p-4 hover:bg-stone-50 transition-colors">
                      <img src={product.imageUrls[0]} alt={product.name} className="w-16 h-16 object-cover rounded"/>
                      <div>
                        <p className="font-semibold text-stone-800">{product.name}</p>
                        <p className="text-amber-700">${product.price.toFixed(2)}</p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="p-8 text-center text-stone-500">No results found for "{searchTerm}"</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;
