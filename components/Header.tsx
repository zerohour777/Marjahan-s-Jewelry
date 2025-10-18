import React, { useState, useRef, useEffect } from 'react';
import { SearchIcon, UserIcon, ShoppingBagIcon, MenuIcon, XIcon, HeartIcon } from './icons/Icons';
import { useAppContext } from '../contexts/AppContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { 
    user,
    cart, 
    wishlist, 
    navigateTo, 
    openAuthModal, 
    logout,
    toggleCart,
    openSearch,
    cartAnimationTrigger
  } = useAppContext();

  const userDropdownRef = useRef<HTMLDivElement>(null);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const isInitialMount = useRef(true);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Shop", page: 'shop' },
    { name: "Collections", page: 'shop' },
    { name: "About Us", page: 'home' },
    { name: "Contact", page: 'home' }
  ];

  const handleNavClick = (page: string) => {
    navigateTo(page);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    if (cart.length === 0) return;

    setIsCartAnimating(true);
    const timer = setTimeout(() => setIsCartAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [cartAnimationTrigger]);

  const UserMenu: React.FC = () => (
    <div className="relative" ref={userDropdownRef}>
      <button onClick={() => setIsUserDropdownOpen(prev => !prev)} className="text-stone-700 hover:text-amber-700 transition-colors" aria-label="My Account">
        <UserIcon />
      </button>
      {isUserDropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
          <div className="px-4 py-2 text-sm text-stone-700 border-b">
            <p className="font-semibold">Hi, {user?.name}</p>
            <p className="text-xs text-stone-500 truncate">{user?.email}</p>
          </div>
          <button onClick={() => { handleNavClick('wishlist'); setIsUserDropdownOpen(false); }} className="w-full text-left block px-4 py-2 text-sm text-stone-700 hover:bg-stone-100">My Wishlist</button>
          <button onClick={() => { logout(); setIsUserDropdownOpen(false); }} className="w-full text-left block px-4 py-2 text-sm text-stone-700 hover:bg-stone-100">Logout</button>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-stone-700 hover:text-amber-700 transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:left-0 lg:translate-x-0">
            <button onClick={() => handleNavClick('home')} className="text-3xl font-serif text-stone-800 tracking-wider">
              Marjahan's
            </button>
          </div>
          <nav className="hidden lg:flex lg:gap-8">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => handleNavClick(link.page)} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 relative group">
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
             {user && <button onClick={() => handleNavClick('wishlist')} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 relative group">
                Wishlist
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-700 group-hover:w-full transition-all duration-300"></span>
              </button>}
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={openSearch} className="text-stone-700 hover:text-amber-700 transition-colors" aria-label="Search"><SearchIcon /></button>
            <button onClick={() => handleNavClick('wishlist')} className="relative text-stone-700 hover:text-amber-700 transition-colors" aria-label="Wishlist">
              <HeartIcon />
              {wishlist.length > 0 && <span className="absolute -top-1 -right-2 bg-amber-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{wishlist.length}</span>}
            </button>
            {user ? <UserMenu /> : <button onClick={() => openAuthModal('login')} className="text-stone-700 hover:text-amber-700 transition-colors" aria-label="Login or Sign up"><UserIcon /></button>}
            <button onClick={toggleCart} className="relative text-stone-700 hover:text-amber-700 transition-colors" aria-label="Shopping Bag">
              <div className={isCartAnimating ? 'animate-cart-jiggle' : ''}>
                <ShoppingBagIcon />
              </div>
              {totalCartItems > 0 && <span className="absolute -top-1 -right-2 bg-amber-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{totalCartItems}</span>}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-white border-t border-stone-200">
          <nav className="flex flex-col items-center gap-4 p-6">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => handleNavClick(link.page)} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 text-lg">
                {link.name}
              </button>
            ))}
             {user && <button onClick={() => handleNavClick('wishlist')} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 text-lg">
                Wishlist
              </button>}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;