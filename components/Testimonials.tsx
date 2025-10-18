import React from 'react';

const QuoteIcon: React.FC = () => (
  <svg className="w-10 h-10 text-amber-400 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 14">
    <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"/>
  </svg>
);

const testimonials = [
  {
    quote: "The quality is simply outstanding for the price. I'm in love with my new necklace! It feels so luxurious and I get compliments everywhere I go.",
    author: "Ayesha K."
  },
  {
    quote: "I ordered a ring for my wife and she was thrilled. The craftsmanship is beautiful and the customer service was excellent. Highly recommended!",
    author: "Bilal S."
  },
  {
    quote: "Marjahan's has become my go-to for elegant jewelry. Their pieces are unique and affordable, a combination you rarely find. Absolutely stunning collection.",
    author: "Fatima Z."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-stone-800 mb-2">Words of Delight</h2>
          <p className="text-stone-600">See what our cherished customers have to say.</p>
          <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-stone-50 p-8 text-center rounded-sm shadow-sm transition-shadow hover:shadow-lg">
              <QuoteIcon />
              <p className="text-stone-600 italic mb-6">"{testimonial.quote}"</p>
              <h4 className="font-semibold text-stone-800 tracking-wider">- {testimonial.author}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
