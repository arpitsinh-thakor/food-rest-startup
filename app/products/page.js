'use client';
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductGridShimmer from '../components/Shimmers/ProductGridShimmer';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/features/searchSlice';

const Products = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.search.query.toLowerCase());

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState('latest');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`api/products/getAllProducts?all=true`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      if (!data || !data.products || data.products.length === 0) {
        console.error('No products found');
        return;
      }

      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      filtered = filtered.filter((product) => {
        const name = product.productName || '';
        const desc = product.productDescription || '';
        const cat = product.category || '';
        return (
          name.toLowerCase().includes(query) ||
          desc.toLowerCase().includes(query) ||
          cat.toLowerCase().includes(query)
        );
      });
    }

    if (sortOption === 'latest') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortOption === 'priceLowHigh') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'priceHighLow') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, sortOption]);

  if (loading) {
    return <ProductGridShimmer count={10} />;
  }

  return (
    <div className="w-full">
      <div className="w-full mx-auto p-4 shadow-lg">
        <div className="flex flex-col items-start w-full mb-3 px-1">
          <div className="flex items-center w-full justify-between mb-1">
            <h2 className="text-2xl font-semibold text-gray-800 ml-1">
              All Products
            </h2>
            <div className="flex gap-2">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="px-3 py-2 border bg-white border-gray-300 rounded-md focus:outline-none
                focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
              >
                <option value="latest">Latest</option>
                <option value="priceLowHigh">Price: Low to High</option>
                <option value="priceHighLow">Price: High to Low</option>
              </select>
              <button
                className="px-3 py-2 text-sm bg-white text-gray-700 rounded hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => fetchProducts()}
              >
                Refresh
              </button>
            </div>
          </div>

          {searchQuery && (
                  <div className="flex justify-center w-full mb-1 px-1">
                    <div className="flex items-center gap-4 px-2 py-2">
                      <h2 className="text-xl text-gray-700 font-semibold">
                        Search Results for:{" "}
                        <span className="text-green-600">{searchQuery}</span>
                      </h2>
                      <p className="text-xl text-gray-700">
                        {filteredProducts.length} products found
                      </p>
                      <button
                        className="px-2 py-0.5 bg-white text-gray-800 rounded hover:bg-gray-200 transition-colorsc cursor-pointer"
                        onClick={() => {
                          dispatch(setSearchQuery(""));
                        }}
                      >
                        Clear Search
                      </button>
                    </div>
                  </div>
                )}
        </div>

        <div className="mb-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div key={item.id} className="flex justify-center p-1">
                <ProductCard product={item} />
              </div>
            ))
          ) : (
            <div className="col-span-5 text-center text-gray-500">
              No products found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
