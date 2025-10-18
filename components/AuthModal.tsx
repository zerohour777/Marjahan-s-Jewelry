import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { XIcon } from './icons/Icons';

const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, authModalView, openAuthModal, login, signup } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAuthModal();
      }
    };
    if (isAuthModalOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAuthModalOpen, closeAuthModal]);
  
  useEffect(() => {
    if (isAuthModalOpen) {
      // Reset fields when modal opens or view changes
      setName('');
      setEmail('');
      setPassword('');
    }
  }, [isAuthModalOpen, authModalView]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authModalView === 'login') {
      login(email, password);
    } else {
      signup(name, email, password);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 relative">
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 transition-colors"
            aria-label="Close"
          >
            <XIcon />
          </button>
          
          <div className="flex border-b border-stone-200 mb-6">
            <button 
              onClick={() => openAuthModal('login')}
              className={`flex-1 py-3 text-lg font-semibold transition-colors ${authModalView === 'login' ? 'text-amber-700 border-b-2 border-amber-700' : 'text-stone-500 hover:text-stone-800'}`}
            >
              Login
            </button>
            <button 
              onClick={() => openAuthModal('signup')}
              className={`flex-1 py-3 text-lg font-semibold transition-colors ${authModalView === 'signup' ? 'text-amber-700 border-b-2 border-amber-700' : 'text-stone-500 hover:text-stone-800'}`}
            >
              Sign Up
            </button>
          </div>

          <h2 id="auth-modal-title" className="text-3xl font-serif text-center text-stone-800 mb-6">
            {authModalView === 'login' ? 'Welcome Back' : 'Create an Account'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authModalView === 'signup' && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-600">Full Name</label>
                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"/>
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-600">Email Address</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"/>
            </div>
            <div>
              <label htmlFor="password"className="block text-sm font-medium text-stone-600">Password</label>
              <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"/>
            </div>
            <button type="submit" className="w-full bg-amber-600 text-white font-bold py-3 px-6 hover:bg-amber-500 transition-all duration-300 text-lg rounded-md">
              {authModalView === 'login' ? 'Login' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
