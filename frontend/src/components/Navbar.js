import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-white text-2xl font-bold hover:text-blue-100 transition">
            🛒 E-Shop
          </Link>
          
          <div className="flex space-x-6 items-center">
            <Link
              to="/"
              className="text-white hover:text-blue-100 transition font-medium"
            >
              Home
            </Link>
            
            <Link
              to="/cart"
              className="text-white hover:text-blue-100 transition font-medium relative"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            
            <Link
              to="/admin"
              className="text-white hover:text-blue-100 transition font-medium"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
