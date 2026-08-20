"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductGridShimmer from "./Shimmers/ProductGridShimmer";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../store/features/searchSlice";
import toast from "react-hot-toast";

const Feed = ({ showOrderSummary }) => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) =>
    state.search.query.toLowerCase()
  );

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMoreProducts, setHasMoreProducts] = useState(true);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState("latest");

  const LIMIT = 10;

  const fetchProducts = async (reset = false) => {
    setLoading(true);
    try {
      const currentOffset = reset ? 0 : offset;
      const response = await fetch(
        `/api/products/getAllProducts?limit=${LIMIT}&offset=${currentOffset}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 429) {
  toast.error("Rate limit exceeded. Please try again later.");
  setHasMoreProducts(false);
  return;
}

const data = await response.json();

if (response.status === 404) {
  if (data?.error === "No products found") {
    setProducts(reset ? [] : products);
    setHasMoreProducts(false);
    return;
  }

  throw new Error(data?.error || "Products not found");
}

if (!response.ok) {
  throw new Error(data?.error || "Failed to fetch products");
}

if (!data?.products || data.products.length === 0) {
  setHasMoreProducts(false);
  return;
}

      setProducts((prev) => {
        if (reset) return data.products;
        const existingIds = new Set(prev.map((p) => p.id));
        const newUnique = data.products.filter((p) => !existingIds.has(p.id));
        return [...prev, ...newUnique];
      });

      setOffset(reset ? LIMIT : (prev) => prev + LIMIT);
      setHasMoreProducts(data.products.length === LIMIT);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(true); 
  }, []);

  useEffect(() => {
    let filtered = [...products];
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      filtered = filtered.filter((product) => {
        const name = product.productName || "";
        const desc = product.productDescription || "";
        const cat = product.category || "";
        return (
          name.toLowerCase().includes(query) ||
          desc.toLowerCase().includes(query) ||
          cat.toLowerCase().includes(query)
        );
      });
    }

    if (sortOption === "latest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortOption === "priceLowHigh") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "priceHighLow") {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [searchQuery, products, sortOption]);

  if (loading && offset === 0) {
    return <ProductGridShimmer count={10} />;
  }

  return (
    <div className="p-2 w-full">
      
      <div className="flex  flex-row items-center justify-center  align-middle w-full px-1 mt-5  mb-5 ml-1 gap-2">
        <h1 className="text-3xl text-gray-900 font-bold text-left">
          Our Products
        </h1>
        <div className="px-1 flex">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="w-7/10 py-2 px-1 border bg-white border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
          >
            <option 
              value="latest">Latest</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      
      {searchQuery && (
  <div className="flex justify-center mb-5 px-1">
    <div className="w-full max-w-2xl py-2 px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-center sm:text-left bg-gray-50 rounded-md shadow-sm">

      {/* Title */}
      <h2 className="text-base sm:text-xl text-gray-700 font-semibold">
        Search Results for:{" "}
        <span className="text-green-600">{searchQuery}</span>
      </h2>

      {/* Count */}
      <p className="text-sm sm:text-base text-gray-700">
        {filteredProducts.length} product{filteredProducts.length !== 1 && "s"} found
      </p>

      {/* Clear Button */}
      <button
        className="text-sm sm:text-base px-3 py-1 mx-auto sm:mx-0 bg-white text-gray-800 rounded border hover:bg-gray-100 transition w-fit cursor-pointer"
        onClick={() => dispatch(setSearchQuery(""))}
      >
        Clear Search
      </button>
    </div>
  </div>
)}



      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div key={item.id} className="flex justify-center p-1">
              <ProductCard
                product={item}
                showOrderSummary={showOrderSummary}
              />
            </div>
          ))
        ) : (
          <div className="col-span-5 text-center text-gray-500">
            {searchQuery
              ? "No products found matching your search."
              : "No products available."}
          </div>
        )}
      </div>

      {hasMoreProducts && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => fetchProducts()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            {loading ? "Loading..." : "Load More Products"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Feed;
