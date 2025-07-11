"use client";

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectIsAuthenticated,
  selectUserFirstName,
  logout,
  selectIsSeller,
<<<<<<< HEAD
} from "../store/features/userSlice";
import { clearCart, selectCartItemCount } from "../store/features/cartSlice";
import {
  Menu,
  X,
  UserCircle,
  Search,
  House,
  ShoppingCart,
  LogIn,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from "react-hot-toast";
import { signOut } from "next-auth/react";
import { setSearchQuery } from "../store/features/searchSlice";
import Image from "next/image";
import logo from "../../public/SwadVeda navbar logo.png";
=======
} from '../store/features/userSlice';
import { clearCart, selectCartItemCount } from '../store/features/cartSlice';
import { Menu, X, UserCircle, Search, House, ShoppingCart, LogIn } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { signOut } from 'next-auth/react';
import { setSearchQuery } from '../store/features/searchSlice';
import Image from 'next/image';
import logo from '../../public/SwadVeda navbar logo.png';
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f

const Navbar = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isSeller = useSelector(selectIsSeller);
  const userFirstName = useSelector(selectUserFirstName);
  const cartItemCount = useSelector(selectCartItemCount);

  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('cart');
    dispatch(logout());
    dispatch(clearCart());
    signOut({ callbackUrl: '/login' });
    toast.success('Logged out successfully!');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      toast.error('Please enter a search term');
      return;
    }
    dispatch(setSearchQuery(search));
    toast.success(`Searching for "${search}"...`);
    setSearch('');
    setMobileSearchOpen(false);
  };

  const greeting = isAuthenticated ? `Hello, ${userFirstName}` : 'Welcome, Guest';

  return (
    <>
      <nav className="bg-gray-900 text-white shadow sticky top-0 z-50 rounded-t-md">
<<<<<<< HEAD
        <div className="max-w-7xl mx-auto px-2 py-1 flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center space-x-4">
            <Link
              href={isAuthenticated && isSeller ? "/seller/dashboard" : "/"}
              className="text-xl font-bold text-green-400 hover:text-green-300"
            >
              <Image
                src={logo}
                width={120}
                height={40}
                className="inline-block w-26 h-auto"
                alt="SwadVeda Logo"
              />
            </Link>
            <Link
              href={isAuthenticated && isSeller ? "/seller/dashboard" : "/"}
              className="flex items-center text-gray-300 hover:text-white"
            >
              <House size={20} className="mr-1" />
=======
        <div className="flex justify-between items-center px-4 py-2">
          {/* Left: Logo & Home */}
          <div className="flex items-center space-x-4">
            <Link href={isAuthenticated && isSeller ? '/seller/dashboard' : '/'}>
              <Image src={logo} width={120} height={40} alt="SwadVeda Logo" />
            </Link>
            <Link href={isAuthenticated && isSeller ? '/seller/dashboard' : '/'}>
              <House size={20} className="text-gray-300 hover:text-white" />
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
            </Link>
          </div>

          {/* Center: Desktop Search */}
          <div className="hidden sm:flex flex-grow max-w-md mx-4">
            <form onSubmit={handleSearch} className="flex flex-grow items-center bg-white rounded-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="flex-grow px-4 py-2 text-black rounded-l-full focus:outline-none"
              />
<<<<<<< HEAD
              <button
                type="submit"
                className="px-4 py-2.5 bg-gray-300 hover:bg-gray-400 rounded-r-full"
              >
=======
              <button type="submit" className="px-4 py-2.5 bg-gray-300 hover:bg-gray-400 rounded-r-full">
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
                <Search size={20} className="text-gray-700" />
              </button>
            </form>
          </div>

          {/* Right: Auth Links & Cart */}
          <div className="hidden sm:flex items-center space-x-4">
            <span className="text-sm text-gray-300">{greeting}</span>
<<<<<<< HEAD
            {!isAuthenticated && (
              <Link
                href="/seller"
                className="text-sm bg-white text-gray-700 hover:text-black rounded-xl px-3 py-1"
              >
=======

            {!isAuthenticated && (
              <Link href="/seller" className="text-sm bg-white text-gray-700 hover:text-black rounded-xl px-3 py-1">
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
                Seller
              </Link>
            )}

            {isAuthenticated && isSeller && (
<<<<<<< HEAD
              <Link
                href="/seller/dashboard"
                className="text-sm bg-white text-gray-700 hover:text-black rounded-xl px-3 py-1"
              >
=======
              <Link href="/seller/dashboard" className="text-sm bg-white text-gray-700 hover:text-black rounded-xl px-3 py-1">
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
                Dashboard
              </Link>
            )}

            {isAuthenticated && !isSeller && (
              <>
                <Link href="/products" className="hover:text-gray-300 text-sm">
                  All Products
                </Link>
                <Link href="/cart" className="relative hover:text-gray-300">
                  <ShoppingCart size={22} />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full px-1.5">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            {!isAuthenticated ? (
              <Link href="/login" className="flex items-center hover:text-gray-300">
                <LogIn size={22} />
                <span className="ml-1 text-sm">Login</span>
              </Link>
            ) : (
              <div className="relative group">
                <button className="hover:text-gray-300 flex items-center">
                  <UserCircle size={26} />
                </button>
<<<<<<< HEAD
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white text-gray-900 rounded shadow-lg z-50">
                    <Link
                      href="/profile"
                      className="block px-4 py-2 hover:bg-blue-100"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/orders"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
=======
                <div className="hidden group-hover:block absolute right-0 mt-2 w-40 bg-white text-gray-900 rounded shadow-lg z-50">
                  <Link href="/profile" className="block px-4 py-2 hover:bg-blue-100">Profile</Link>
                  {!isSeller && <Link href="/orders" className="block px-4 py-2 hover:bg-green-100">Orders</Link>}
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-100">Logout</button>
                </div>
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
              </div>
            )}
          </div>

          {/* Mobile: Search, Cart, Menu */}
          <div className="sm:hidden flex items-center space-x-4">
<<<<<<< HEAD
            {/* Search Icon */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="text-gray-300 hover:text-white"
            >
              <Search size={22} />
            </button>

=======
            <button onClick={() => setMobileSearchOpen(!mobileSearchOpen)} className="text-gray-300 hover:text-white">
              <Search size={22} />
            </button>
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
            {isAuthenticated && !isSeller && (
              <Link href="/cart" className="relative hover:text-gray-300">
                <ShoppingCart size={22} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full px-1.5">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            )}
<<<<<<< HEAD

            {/* Hamburger Menu */}
=======
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
            <button onClick={() => setMobileMenuOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {mobileSearchOpen && (
<<<<<<< HEAD
        <div
          className="sm:hidden  px-1 py-1 shadow
          bg-gradient-to-r from-[#ff9a56] to-[#ffb366]
          "
        >
          <form
            onSubmit={handleSearch}
            className="flex items-center rounded-full overflow-hidden border shadow-sm "
          >
=======
        <div className="sm:hidden px-2 py-2 bg-gradient-to-r from-[#ff9a56] to-[#ffb366]">
          <form onSubmit={handleSearch} className="flex items-center rounded-full overflow-hidden border">
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="flex-grow px-4 py-2 text-black"
            />
            <button type="submit" className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200">
              <Search size={20} className="text-gray-700" />
            </button>
          </form>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="fixed right-0 top-0 h-full w-4/7 bg-white z-50 p-5 shadow-lg">
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-3 text-gray-800">
                <div className="text-sm text-gray-600">{greeting}</div>
<<<<<<< HEAD
                {!isAuthenticated && (
                  <Link
                    href="/seller"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block hover:text-green-600"
                  >
                    Seller
                  </Link>
                )}
                {isAuthenticated && !isSeller && (
                  <>
                    <Link
                      href="/products"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block hover:text-green-600"
                    >
                      All Products
                    </Link>
                    <Link
                      href="/cart"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block hover:text-green-600"
                    >
                      Cart{" "}
                      {cartItemCount > 0 && (
                        <span className="ml-1 bg-red-600 text-white text-xs rounded-full px-2 py-1">
                          {cartItemCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}

=======
                {!isAuthenticated && <Link href="/seller" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">Seller</Link>}
                {isAuthenticated && !isSeller && (
                  <>
                    <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">All Products</Link>
                    <Link href="/cart" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">
                      Cart {cartItemCount > 0 && <span className="ml-1 bg-red-600 text-white text-xs rounded-full px-2 py-1">{cartItemCount}</span>}
                    </Link>
                  </>
                )}
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
                {!isAuthenticated ? (
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">Login</Link>
                ) : (
                  <>
<<<<<<< HEAD
                    <Link
                      href="/profile"
                      className="block hover:text-green-600"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    {!isSeller && (
                      <Link
                        href="/orders"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block hover:text-green-600"
                      >
                        Orders
                      </Link>
                    )}
=======
                    <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">Profile</Link>
                    {!isSeller && <Link href="/orders" onClick={() => setMobileMenuOpen(false)} className="block hover:text-green-600">Orders</Link>}
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
                  </>
                )}
              </div>
            </div>
            {isAuthenticated && (
<<<<<<< HEAD
              <button
                onClick={handleLogout}
                className="w-full mt-4 bg-red-600 text-white py-2 rounded hover:bg-red-700 curosr-pointer"
              >
                Logout
              </button>
=======
              <button onClick={handleLogout} className="w-full mt-4 bg-red-600 text-white py-2 rounded hover:bg-red-700">Logout</button>
>>>>>>> 6fbf48933d3f91deb5513d58cf6633880544298f
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
