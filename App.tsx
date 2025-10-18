import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';
import WishlistPage from './components/WishlistPage';
import LoadingSpinner from './components/LoadingSpinner';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import ProductModal from './components/ProductModal';
import { AppProvider, useAppContext } from './contexts/AppContext';
import type { Product } from './types';
import { fetchProductsFromFacebook } from './services/facebookService';

const AppContent: React.FC = () => {
  const { currentPage, viewedProduct, allProducts } = useAppContext();
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <FeaturedProducts products={featuredProducts} />
            <AboutSection />
            <Testimonials />
          </>
        )}
        {currentPage === 'shop' && <ShopPage products={allProducts} />}
        {currentPage === 'wishlist' && <WishlistPage products={allProducts} />}
      </main>
      <Footer />
      
      {/* Global Modals and Overlays */}
      <AuthModal />
      <CartDrawer />
      <SearchOverlay products={allProducts} />
      {viewedProduct && <ProductModal product={viewedProduct} />}
    </div>
  );
};

const App: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const products = await fetchProductsFromFacebook();
        setAllProducts(products);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(`Failed to load products. ${errorMessage}`);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-stone-50 text-center p-4">
        <h1 className="text-3xl font-serif text-red-600 mb-4">Oops! Something went wrong.</h1>
        <p className="text-stone-700 mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-amber-600 text-white font-semibold py-2 px-6 hover:bg-amber-500 transition-colors duration-300 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <AppProvider products={allProducts}>
      <AppContent />
    </AppProvider>
  );
};

export default App;
