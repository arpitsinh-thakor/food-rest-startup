'use client';

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { selectIsAuthenticated, selectUserFirstName, logout } from "../store/features/userSlice";
import { clearCart, selectCartItemCount } from "../store/features/cartSlice";
import { Menu, X, UserCircle, Search, House, ShoppingCart, LogIn } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from 'react-hot-toast';
import { signOut } from "next-auth/react";
import { setSearchQuery } from "../store/features/searchSlice";

const Navbar = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userFirstName = useSelector(selectUserFirstName);
  const cartItemCount = useSelector(selectCartItemCount);
  const greeting = isAuthenticated ? `Hello, ${userFirstName}` : "Welcome, Guest";
  const [search, setSearch] = useState("");

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const timeoutRef = useRef(null);
  const dispatch = useDispatch();

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 400);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    dispatch(logout());
    dispatch(clearCart())
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    signOut({ callbackUrl: '/login' });
    localStorage.removeItem("cart");
    toast.success("Logged out successfully!");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() === "") {
      toast.error("Please enter a search term");
      return;
    }
    dispatch(setSearchQuery(search));
    toast.success(`Searching for "${search}"...`);
    setSearch("");
  }

  // Close sidebar on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-gray-900 text-white shadow sticky top-0 z-50 rounded-t-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

          {/* Left: Logo */}
          <div className="flex items-center space-xl-4 gap-1">
            <Link href="/" className="text-xl mr-1 font-bold text-green-400 hover:text-green-300">
              Food-Rest
            </Link>
            <Link href="/" className="flex items-center text-gray-300 hover:text-white">
              <House size={20} className="mr-1" />
            </Link>
          </div>

          {/* Center: Search (hidden on mobile) */}
          <div className="hidden sm:block mx-4 w-full max-w-md">
            <form onSubmit={(e) => handleSearch(e)} className="flex items-center bg-white rounded-full overflow-hidden">
              <input
                type="text"
                name="search"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-grow px-4 py-2 text-black placeholder-gray-400 focus:outline-none"
              />
              <button type="submit" className="px-4 py-2 bg-gray-300 hover:bg-gray-400">
                <Search size={20} className="text-gray-700" />
              </button>
            </form>
          </div>


          {/* Right: Desktop Links */}
          <div className="hidden sm:flex items-center gap-4">
            <span className="text-sm text-gray-300">{greeting}</span>
            <Link href="/seller" className="text-sm bg-white text-gray-700 hover:text-black rounded-xl px-3 py-1">
              Seller
            </Link>
            <Link href="/products" className="hover:text-gray-300 text-sm">All Products</Link>
            <Link href="/cart" className="relative hover:text-gray-300">
              <ShoppingCart size={22} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full px-1.5">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {!isAuthenticated ? (
              <Link href="/login" className="flex items-center hover:text-gray-300">
                <LogIn size={22} />
                <span className="ml-1 text-sm">Login</span>
              </Link>
            ) : (
              <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                <button className="hover:text-gray-300 flex items-center">
                  <UserCircle size={26} />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white text-gray-900 rounded shadow-lg z-50">
                    <Link href="/profile" className="block px-4 py-2 hover:bg-blue-100">Profile</Link>
                    <Link href="/orders" className="block px-4 py-2 hover:bg-green-100">Orders</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-100">Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Hamburger Icon - Mobile */}
          <div className="sm:hidden flex items-center space-x-4">
            <Link href="/cart" className="relative hover:text-gray-300">
              <ShoppingCart size={22} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-1 bg-red-600 text-white text-xs font-semibold rounded-full px-1.5">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <div className="sm:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
          </div>
        </div>
      </nav>

      {/* Overlay + Sidebar */}
      {mobileMenuOpen && (
        <>
          {/* Dim Background */}
          
          {/* Slide-in Sidebar */}
          <div className="fixed right-0 top-0 h-full w-4/7 justify-between bg-white z-50 p-5 shadow-lg transition-transform duration-300 transform translate-x-0">
            <div className="flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-3 text-gray-00">
                <div className="text-sm text-gray-600">{greeting}</div>
                <Link href="/seller" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>Seller</Link>
                <Link href="/products" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>All Products</Link>
                <Link href="/cart" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>
                  Cart {cartItemCount > 0 && <span className="ml-1 bg-red-600 text-white text-xs rounded-full px-2 py-1">{cartItemCount}</span>}
                </Link>

                {!isAuthenticated ? (
                  <Link href="/login" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                ) : (
                  <>
                    <Link href="/profile" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
                    <Link href="/orders" className="block hover:text-green-600" onClick={() => setMobileMenuOpen(false)}>Orders</Link>
                  </>
                )}
              </div>

            </div>
            <div
            
              >
                {isAuthenticated && (
                  <button 
                    onClick={handleLogout} 
                    className="fixed right-0 bottom-0 mt-4 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
                    Logout
                  </button>
                )}
              </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;