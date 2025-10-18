import React from 'react';
import { useAppContext } from '../contexts/AppContext';
// FIX: Import ShoppingBagIcon to be used when the cart is empty.
import { XIcon, TrashIcon, ShoppingBagIcon } from './icons/Icons';
import type { CartItem } from '../types';

const CartDrawer: React.FC = () => {
  const { isCartOpen, toggleCart, cart, removeFromCart, updateCartQuantity } = useAppContext();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleCart}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-stone-200">
            <h2 className="text-2xl font-serif text-stone-800">Shopping Bag</h2>
            <button onClick={toggleCart} className="text-stone-500 hover:text-stone-800" aria-label="Close cart">
              <XIcon />
            </button>
          </div>

          {/* Cart Items */}
          {cart.length > 0 ? (
            <div className="flex-grow overflow-y-auto p-6">
              <ul className="space-y-6">
                {cart.map(item => (
                  <li key={item.product.id} className="flex gap-4">
                    <img src={item.product.imageUrls[0]} alt={item.product.name} className="w-24 h-24 object-cover rounded-md"/>
                    <div className="flex-grow flex flex-col">
                      <h3 className="font-semibold text-stone-800">{item.product.name}</h3>
                      <p className="text-stone-500 text-sm">${item.product.price.toFixed(2)}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-stone-200">
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="px-2 py-1 text-sm hover:bg-stone-100">-</button>
                          <span className="px-3 py-1 text-sm">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} className="px-2 py-1 text-sm hover:bg-stone-100">+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-stone-400 hover:text-red-600" aria-label={`Remove ${item.product.name}`}>
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex-grow flex items-center justify-center text-center p-6">
              <div>
                <ShoppingBagIcon className="mx-auto h-12 w-12 text-stone-300" />
                <p className="mt-4 text-stone-500">Your shopping bag is empty.</p>
              </div>
            </div>
          )}

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-stone-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-stone-800">Subtotal</span>
                <span className="text-xl font-semibold text-stone-800">${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full bg-amber-600 text-white font-bold py-3 px-6 hover:bg-amber-500 transition-all duration-300 text-lg rounded-md">
                Proceed to Checkout
              </button>
              <button onClick={toggleCart} className="w-full text-center mt-2 text-amber-700 font-semibold py-2">
                or Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;