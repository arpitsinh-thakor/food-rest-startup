import { Instagram, Facebook, Mail, Phone, PhoneCall } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 mb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Food Rest Startup</h2>
          <p className="text-sm text-gray-400">
            Revolutionizing the way you discover, order, and enjoy your favorite foods. Fast, fresh, and delivered to your door.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/orders" className="hover:text-white">Track Your Order</Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white">All Products</Link></li>
            <li>
              <Link href="/about" className="hover:text-white">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">Contact Us</Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-white">Your Orders</Link>
            </li>

          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2"><Mail size={16} /> support@foodrest.com</li>
            <li className="flex items-center gap-2"><Phone size={16} /> +91-98765-43210</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-md font-semibold mb-3">Follow Us</h3>
          <div className="flex flex-col gap-2 space-x-4 text-blue-400">
            <div className="flex items-center gap-2">
              <a href="" className='flex items-center  hover:text-white' target="_blank" rel="noopener noreferrer">
                <Instagram size={20} />
                <span className="ml-2">Instagram</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a href="" className='flex items-center  hover:text-white' target="_blank" rel="noopener noreferrer">
                <Facebook size={20} />
                <span className="ml-2">Facebook</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a href="" className='flex items-center  hover:text-white' target="_blank" rel="noopener noreferrer">
                <PhoneCall size={20} />
                <span className="ml-2">Watsapp</span>
              </a>
            </div>
              
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-20 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        &copy; 2025 Food Rest Startup. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
