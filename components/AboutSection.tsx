import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/jewelrycraft/800/600" 
                alt="Marjahan's Workshop" 
                className="w-full h-auto object-cover rounded-sm shadow-xl"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-amber-300 rounded-sm -z-10"></div>
            </div>
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl font-serif text-stone-800 mb-4">The Art of Adornment</h2>
            <p className="text-stone-600 mb-4 leading-relaxed">
              At Marjahan's, we believe that fine jewelry is more than just an accessory—it's a form of self-expression, a celebration of moments, and a legacy to be cherished. Our journey began with a simple idea: to create breathtaking pieces that blend timeless elegance with contemporary design, making luxury accessible to all.
            </p>
            <p className="text-stone-600 mb-6 leading-relaxed">
              Every piece in our collection is meticulously crafted by skilled artisans, using ethically sourced materials and a passion for perfection. We are dedicated to bringing you unparalleled quality and design, so you can wear your story with pride and confidence.
            </p>
            <button className="text-amber-700 border border-amber-700 font-semibold py-2 px-8 hover:bg-amber-700 hover:text-white transition-all duration-300 ease-in-out">
              Discover Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;