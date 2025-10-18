import React from 'react';
import { useAppContext } from '../contexts/AppContext';

const Hero: React.FC = () => {
  const { navigateTo } = useAppContext();

  return (
    <section 
      className="relative h-[70vh] min-h-[500px] bg-cover bg-center bg-no-repeat flex items-center justify-center" 
      style={{ backgroundImage: `url('https://picsum.photos/seed/jewelrydisplay/1800/1200')` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 text-center text-white p-6">
        <h1 className="text-4xl md:text-6xl font-serif leading-tight mb-4 tracking-wide">
          Where <span className="text-amber-300">LUXURY</span> meets <span className="text-amber-300">AFFORDABILITY.</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light">
          Discover exquisite jewelry that doesn't compromise on quality or craftsmanship.
        </p>
        <button 
          onClick={() => navigateTo('shop')}
          className="bg-white text-stone-900 font-semibold py-3 px-8 hover:bg-amber-400 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          SHOP THE COLLECTION
        </button>
      </div>
    </section>
  );
};

export default Hero;
