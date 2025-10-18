import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, User, CartItem } from '../types';

interface AppContextType {
  // Products
  allProducts: Product[];

  // Navigation
  currentPage: string;
  navigateTo: (page: string) => void;

  // Auth
  user: User | null;
  isAuthModalOpen: boolean;
  authModalView: 'login' | 'signup';
  login: (email: string, pass: string) => void;
  signup: (name: string, email: string, pass: string) => void;
  logout: () => void;
  openAuthModal: (view: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  
  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  toggleCart: () => void;
  cartAnimationTrigger: number;

  // Wishlist
  wishlist: number[]; // array of product ids
  toggleWishlist: (productId: number) => void;
  isProductInWishlist: (productId: number) => boolean;
  
  // Search
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  
  // Product Modal
  viewedProduct: Product | null;
  setViewedProduct: (product: Product | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
  products: Product[];
}

export const AppProvider: React.FC<AppProviderProps> = ({ children, products }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<'login' | 'signup'>('login');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [viewedProduct, setViewedProduct] = useState<Product | null>(null);
  const [cartAnimationTrigger, setCartAnimationTrigger] = useState(0);

  useEffect(() => {
    // Load state from localStorage on initial render
    const storedUser = localStorage.getItem('marjahans_user');
    const storedCart = localStorage.getItem('marjahans_cart');
    const storedWishlist = localStorage.getItem('marjahans_wishlist');
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedCart) setCart(JSON.parse(storedCart));
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
  }, []);
  
  // --- Auth ---
  const login = (email: string, pass: string) => {
    // Mock login
    const mockUser = { name: email.split('@')[0], email };
    setUser(mockUser);
    localStorage.setItem('marjahans_user', JSON.stringify(mockUser));
    closeAuthModal();
  };

  const signup = (name: string, email: string, pass: string) => {
    // Mock signup
    const mockUser = { name, email };
    setUser(mockUser);
    localStorage.setItem('marjahans_user', JSON.stringify(mockUser));
    closeAuthModal();
  };
  
  const logout = () => {
    setUser(null);
    localStorage.removeItem('marjahans_user');
  };

  const openAuthModal = (view: 'login' | 'signup') => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
  };
  const closeAuthModal = () => setIsAuthModalOpen(false);

  // --- Navigation ---
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // --- Cart ---
  const updateCartAndStorage = (newCart: CartItem[]) => {
      setCart(newCart);
      localStorage.setItem('marjahans_cart', JSON.stringify(newCart));
  }

  const addToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      let newCart;
      if (existingItem) {
        newCart = prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newCart = [...prevCart, { product, quantity }];
      }
      updateCartAndStorage(newCart);
      return newCart;
    });
    setCartAnimationTrigger(prev => prev + 1);
  };

  const removeFromCart = (productId: number) => {
    const newCart = cart.filter(item => item.product.id !== productId);
    updateCartAndStorage(newCart);
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      const newCart = cart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      updateCartAndStorage(newCart);
    }
  };
  const toggleCart = () => setIsCartOpen(prev => !prev);
  
  // --- Wishlist ---
  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('marjahans_wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };
  const isProductInWishlist = (productId: number) => wishlist.includes(productId);

  // --- Search ---
  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const value = {
    allProducts: products,
    currentPage,
    navigateTo,
    user,
    isAuthModalOpen,
    authModalView,
    login,
    signup,
    logout,
    openAuthModal,
    closeAuthModal,
    cart,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleCart,
    cartAnimationTrigger,
    wishlist,
    toggleWishlist,
    isProductInWishlist,
    isSearchOpen,
    openSearch,
    closeSearch,
    viewedProduct,
    setViewedProduct,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};