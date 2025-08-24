import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Cart from './Cart';
import SignUpModal from './SignUpModal';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  return (
    <header className="bg-amber-50 shadow-sm border-b border-amber-100">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          
          <div className="flex items-center space-x-4">
            <span>Refer a friend & get <span className="text-red-400 font-semibold">$20</span> in credits each ✨</span>

          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold text-gray-900 hover:text-amber-600 transition-colors">
            July
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                location.pathname === '/' 
                  ? 'text-amber-600 border-b-2 border-amber-600' 
                  : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              className={`font-medium transition-colors ${
                location.pathname === '/shop' 
                  ? 'text-amber-600 border-b-2 border-amber-600' 
                  : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Shop
            </Link>
            <Link 
              to="/features" 
              className={`font-medium transition-colors ${
                location.pathname === '/features' 
                  ? 'text-amber-600 border-b-2 border-amber-600' 
                  : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Features
            </Link>
            <Link 
              to="/blog" 
              className={`font-medium transition-colors ${
                location.pathname === '/blog' 
                  ? 'text-amber-600 border-b-2 border-amber-600' 
                  : 'text-gray-600 hover:text-amber-600'
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-amber-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Account */}
            <button 
              onClick={() => setIsSignUpOpen(true)}
              className="p-2 hover:bg-amber-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Cart */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:bg-amber-100 rounded-full transition-colors relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-amber-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="bg-amber-100 border-t border-amber-200 py-4">
          <div className="container mx-auto px-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 pl-12 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-amber-200 py-4">
          <div className="container mx-auto px-4">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 px-4 rounded-lg transition-colors ${
                  location.pathname === '/' 
                    ? 'bg-amber-100 text-amber-700' 
                    : 'text-gray-700 hover:bg-amber-50'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/shop" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 px-4 rounded-lg transition-colors ${
                  location.pathname === '/shop' 
                    ? 'bg-amber-100 text-amber-700' 
                    : 'text-gray-700 hover:bg-amber-50'
                }`}
              >
                Shop
              </Link>
              <Link 
                to="/features" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 px-4 rounded-lg transition-colors ${
                  location.pathname === '/features' 
                    ? 'bg-amber-100 text-amber-700' 
                    : 'text-gray-700 hover:bg-amber-50'
                }`}
              >
                Features
              </Link>
              <Link 
                to="/blog" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-2 px-4 rounded-lg transition-colors ${
                  location.pathname === '/blog' 
                    ? 'bg-amber-100 text-amber-700' 
                    : 'text-gray-700 hover:bg-amber-50'
                }`}
              >
                Blog
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      {/* Sign Up Modal */}
      <SignUpModal isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)} />
    </header>
  );
};

export default Header;
