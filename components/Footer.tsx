import React from 'react';
import { FacebookIcon, InstagramIcon } from './icons/Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-800 text-stone-300 pt-16 pb-8">
      <div className="container mx-auto px-6">
        {/* Newsletter and Socials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-stone-700 pb-12">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-serif text-white mb-2">Marjahan's</h3>
            <p className="text-sm text-stone-400">Where LUXURY meets AFFORDABILITY.</p>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-lg font-semibold text-white mb-4">Join Our Exclusive Circle</h4>
            <p className="text-stone-400 mb-4">Be the first to know about new collections, special offers, and styling tips.</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
              <input 
                type="email" 
                id="newsletter-email"
                placeholder="Enter your email address"
                className="flex-grow bg-stone-700 text-white placeholder-stone-500 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button type="submit" className="bg-amber-600 text-white font-semibold py-2 px-6 hover:bg-amber-500 transition-colors duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Shop</h5>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">About Us</h5>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Craftsmanship</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Customer Care</h5>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping & Returns</a></li>
              <li><a href="mailto:marjahans2020@gmail.com" className="hover:text-amber-400 transition-colors">marjahans2020@gmail.com</a></li>
              <li><a href="tel:+923130188882" className="hover:text-amber-400 transition-colors">+92 313 0188882</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Follow Us</h5>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/marjahans2020" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-amber-400 transition-colors" aria-label="Follow us on Instagram"><InstagramIcon /></a>
              <a href="https://www.facebook.com/Marjahans2025/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-amber-400 transition-colors" aria-label="Follow us on Facebook"><FacebookIcon /></a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-stone-500 text-sm pt-8 border-t border-stone-700">
          <p>&copy; {new Date().getFullYear()} Marjahan's. All Rights Reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;