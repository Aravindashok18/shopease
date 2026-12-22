import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiMenu, FiX, FiLogOut, FiUser } from 'react-icons/fi';
import { login, logout } from '../redux/slices/authSlice';
import { setCategory } from '../redux/slices/filterSlice';
import { fetchProducts, fetchProductsByCategory } from '../redux/slices/productSlice';

const CATEGORIES = [
  { label: 'All Products', value: 'all' },
  { label: 'Electronics', value: 'electronics' },
  { label: "Men's Clothing", value: "men's clothing" },
  { label: "Women's Clothing", value: "women's clothing" },
  { label: 'Jewelry', value: 'jewelery' }, // spelled this way by the product API
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  const showCategory = (value) => {
    dispatch(setCategory(value));
    dispatch(value === 'all' ? fetchProducts() : fetchProductsByCategory(value));
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
            <span className="text-3xl">🛍️</span>
            <span>ShopEase</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-blue-200 transition">
              Home
            </Link>
            <div className="relative group">
              <button className="hover:text-blue-200 transition">Categories</button>
              <div className="absolute left-0 mt-0 w-48 bg-white text-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                {CATEGORIES.map(({ label, value }) => (
                  <Link
                    key={value}
                    to="/"
                    onClick={() => showCategory(value)}
                    className="block px-4 py-2 hover:bg-blue-100 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Wishlist */}
            <Link to="/wishlist" aria-label="Wishlist" className="relative hover:text-blue-200 transition">
              <FiHeart className="text-2xl" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" aria-label="Cart" className="relative hover:text-blue-200 transition">
              <FiShoppingCart className="text-2xl" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <FiUser className="text-xl" />
                  <span className="text-sm">{user?.name || 'User'}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 bg-red-600 px-3 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  <FiLogOut className="text-lg" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => dispatch(login({ name: 'Demo User' }))}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Demo Login
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-2xl"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-blue-400 pt-4">
            <Link to="/" className="block py-2 hover:text-blue-200 transition">
              Home
            </Link>
            {CATEGORIES.map(({ label, value }) => (
              <Link
                key={value}
                to="/"
                onClick={() => showCategory(value)}
                className="block py-2 pl-4 hover:text-blue-200 transition"
              >
                {label}
              </Link>
            ))}
            <Link to="/cart" className="flex items-center space-x-2 py-2 hover:text-blue-200 transition">
              <FiShoppingCart />
              <span>Cart ({cartItems.length})</span>
            </Link>
            <Link to="/wishlist" className="flex items-center space-x-2 py-2 hover:text-blue-200 transition">
              <FiHeart />
              <span>Wishlist ({wishlistItems.length})</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;