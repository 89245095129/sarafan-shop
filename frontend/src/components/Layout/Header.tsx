import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiUser, FiMenu } from "react-icons/fi";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">Sarafan</span>
            <span className="text-sm text-gray-500 hidden sm:inline">Market</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-gray-700 hover:text-primary-600 transition">
              Товары
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-primary-600 transition">
              Категории
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-primary-600 transition">
              <FiShoppingCart className="w-6 h-6" />
            </Link>
            
            <Link to="/login" className="flex items-center space-x-2 p-2 text-gray-700 hover:text-primary-600 transition">
              <FiUser className="w-6 h-6" />
              <span className="hidden sm:inline">Войти</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary-600 transition"
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4">
            <div className="flex flex-col space-y-2 py-2">
              <Link to="/products" className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Товары
              </Link>
              <Link to="/categories" className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Категории
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
