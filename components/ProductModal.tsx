import React, { useState, useEffect, useRef } from 'react';
import type { Product } from '../types';
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from './icons/Icons';
import { useAppContext } from '../contexts/AppContext';

interface ProductModalProps {
  product: Product;
}

const ProductModal: React.FC<ProductModalProps> = ({ product }) => {
  const { setViewedProduct, addToCart } = useAppContext();
  const [selectedImage, setSelectedImage] = useState(product.imageUrls[0]);
  const [quantity, setQuantity] = useState(1);
  const modalRef = useRef<HTMLDivElement>(null);

  const closeModal = () => setViewedProduct(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    modalRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIndex = product.imageUrls.indexOf(selectedImage);
    const prevIndex = (currentIndex - 1 + product.imageUrls.length) % product.imageUrls.length;
    setSelectedImage(product.imageUrls[prevIndex]);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIndex = product.imageUrls.indexOf(selectedImage);
    const nextIndex = (currentIndex + 1) % product.imageUrls.length;
    setSelectedImage(product.imageUrls[nextIndex]);
  };
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    closeModal();
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${product.id}`}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col lg:flex-row overflow-hidden outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Gallery */}
        <div className="w-full lg:w-1/2 p-4 flex flex-col">
          <div className="relative group flex-grow flex items-center justify-center mb-4 overflow-hidden rounded-md">
            <img
              key={selectedImage}
              src={selectedImage}
              alt={product.name}
              className="max-h-[60vh] w-auto object-contain animate-image-fade-in"
            />
            {product.imageUrls.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-stone-800 hover:bg-white/90 transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Previous image"
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-stone-800 hover:bg-white/90 transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Next image"
                >
                  <ChevronRightIcon />
                </button>
              </>
            )}
          </div>
          <div className="flex gap-2 justify-center">
            {product.imageUrls.map((url, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(url)}
                className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-300 transform ${selectedImage === url ? 'border-amber-500 scale-105 shadow-lg' : 'border-transparent hover:border-amber-300 hover:scale-110'}`}
                aria-label={`View image ${index + 1} of ${product.name}`}
              >
                <img src={url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full lg:w-1/2 p-8 flex flex-col overflow-y-auto">
          <div>
            <p className="text-sm uppercase tracking-wider text-stone-500 mb-2">{product.category}</p>
            <h2 id={`modal-title-${product.id}`} className="text-3xl font-serif text-stone-800 mb-4">{product.name}</h2>
            <p className="text-3xl text-amber-700 mb-6">${product.price.toFixed(2)}</p>
            <p className="text-stone-600 leading-relaxed mb-6">{product.description}</p>
          </div>
          <div className="mt-auto">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center border border-stone-300">
                <button onClick={decrementQuantity} className="px-3 py-1 text-lg hover:bg-stone-100 transition-colors" aria-label="Decrease quantity">-</button>
                <span className="px-4 py-1" aria-live="polite">{quantity}</span>
                <button onClick={incrementQuantity} className="px-3 py-1 text-lg hover:bg-stone-100 transition-colors" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button onClick={handleAddToCart} className="w-full bg-amber-600 text-white font-bold py-3 px-6 hover:bg-amber-500 transition-all duration-300 text-lg">
              Add to Cart
            </button>
          </div>
        </div>
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 transition-colors z-10"
          aria-label="Close"
        >
          <XIcon />
        </button>
      </div>
    </div>
  );
};

export default ProductModal;