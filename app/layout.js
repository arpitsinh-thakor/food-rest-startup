// app/layout.js or layout.jsx

import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import Providers from './store/Providers';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';
import AutoLogin from './components/AutoLogin';
import { GoogleProvider } from './GoogleProvider';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata = {
  title: 'SwadVeda | Pure & Authentic Food Products',
  description:
    'Buy organic, handmade, and authentic food products directly from trusted sellers. SwadVeda offers pure ghee, spices, oils, sweets, and more — with fast delivery across India.',
  keywords: [
    'organic food India',
    'handmade products',
    'buy ghee online',
    'SwadVeda store',
    'natural spices',
    'cold pressed oils',
    'ayurvedic food items',
    'Indian traditional products',
    'authentic groceries',
    'pure sweets',
    'healthy snacks',
    'sustainable food',
    'local food products',
    'handcrafted food items',
    'SwadVeda online shopping',
    'gourmet food India',
    'artisanal food products',
    'natural food delivery',
    'eco-friendly food packaging',
    'support local farmers',
    'traditional Indian food',
    'organic grocery store',
    'handmade sweets',
    'pure spices online',
    'cold pressed oils India',
    'natural food products',
    'SwadVeda India',
    'authentic Indian snacks',
    'handmade grocery items',
    'organic food delivery',
    'healthy Indian food',    
  ],
  openGraph: {
    title: 'SwadVeda | Authentic Handmade Food Products',
    description:
      'SwadVeda is your one-stop shop for organic, handmade, and ayurvedic food items. Shop natural ghee, spices, cold-pressed oils, sweets, and more.',
    url: 'https://swadveda.in',
    siteName: 'SwadVeda',
    images: [
      {
        url: 'https://swadveda.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SwadVeda Organic Products Banner',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SwadVeda | Authentic Handmade Food Products',
    description:
      'Shop India’s finest collection of handmade, organic food and grocery products.',
    images: ['https://swadveda.in/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  metadataBase: new URL('https://swadveda.in'),
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans text-gray-900 min-h-screen">
        <GoogleProvider>

        <Providers>
          {/* Full height flex container */}
          <div className="flex flex-col min-h-screen
            lg:ml-4 lg:mr-4
            md:ml-2 md:mr-2
            ">
            
            <AutoLogin>

            <Navbar />
            
            </AutoLogin>

            {/* Toast notifications */}

            <Toaster
              position="top-center"
              reverseOrder={false}
              toastOptions={{
                className: 'bg-gray-800 text-white',
                duration: 1000,
                style: {
                  fontSize: '0.875rem',
                  padding: '0.5rem 1rem',
                },
              }}
            />

            {/* Main content that grows */}
            <main className="flex-grow">
                {
                  children
                }
            </main>
              
            <Footer />
          </div>
        </Providers>

      </GoogleProvider>
      </body>
    </html>
  );
}
