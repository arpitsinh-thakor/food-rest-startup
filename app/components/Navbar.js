'use client';

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { selectIsAuthenticated, selectUserFirstName } from "../store/features/userSlice";
import { UserCircle, Search, House, ShoppingCart, LogIn } from "lucide-react";
import { useState, useRef } from "react";
import {toast} from 'react-hot-toast';
import { logout } from "../store/features/userSlice"; // Assuming you have a logout action
import { selectCartItemCount } from "../store/features/cartSlice";

const Navbar = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userFirstName = useSelector(selectUserFirstName);
  const greeting = isAuthenticated ? `Hello, ${userFirstName}` : "Welcome, Guest";
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeoutRef = useRef(null);

  const dispatch = useDispatch();

  const cartItemCount = useSelector(selectCartItemCount)

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 500); 
  };

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    dispatch(logout()); 
    setDropdownOpen(false); 
    toast.success("Logged out successfully!");
  };

  return (

    <nav className="bg-gray-900 text-white shadow sticky top-0 z-50  rounded-t-md p-1">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left: Brand + Links */}
        <div className="flex items-center space-x-4">
          <Link href="/" className="text-xl font-bold text-green-400 hover:text-green-300">
            Food-Rest-Startup
          </Link>
          <Link href="/" className="hover:text-gray-300">
            <House size={24} className="inline-block mr-1" />
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="mx-4 w-full max-w-md">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const query = e.target.search.value.trim();
              if (query) {
                // toast.success(`Searching for "${query}"`);
              }
            }} 
            className="flex items-center bg-white rounded-full overflow-hidden shadow-sm focus-within:ring-1 focus-within:ring-white"
          >
            <input 
              type="text"
              name="search"
              placeholder="Search for products..."
              className="flex-grow px-4 py-2  text-black placeholder-gray-400 focus:outline-none"
            />
            <button 
              type="submit" 
              className="p-2 bg-white rounded-r-full text-gray-500 hover:bg-gray-200 transition"
            >
              <Search size={20} className="text-gray-800" />
            </button>
          </form>

        </div>


        {/* Right: Auth / Profile Section */}
        <div className="flex gap-2 items-center space-x-2 relative">
          <span className="text-sm text-gray-300">{greeting}</span>

          <Link href="/seller" className="bg-white text-gray-500 border hover:border border-white rounded-xl px-4">Seller</Link>
          <Link href="/products" className="hover:text-gray-300">All Products</Link>

          <Link href="/cart" className="relative hover:text-gray-300">
            <ShoppingCart size={24} className="inline-block mr-1" />
            
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full px-1.5 py-0.5">
                {cartItemCount}
              </span>
            )}
          </Link>

          {!isAuthenticated ? (
            <Link href="/login" className="
              flex items-center 
              hover:text-gray-300">
              <LogIn size={24} />
              <span className="ml-1">Login</span>
            </Link>
          ) : (
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Profile Icon */}
              <button className="hover:text-gray-300 flex items-center">
                <UserCircle size={28} />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-25 bg-white text-gray-900 rounded shadow-lg z-50">
                  <Link href="/profile" className="block px-4 py-2 hover:bg-blue-200">Profile</Link>
                  <Link href="/orders" className="block px-4 py-2 hover:bg-green-100">Orders</Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-red-100 text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
