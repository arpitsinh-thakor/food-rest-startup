'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import ProductGridShimmer from '../components/Shimmers/ProductGridShimmer';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/features/searchSlice';

const {feedData} =  require("../utils/constants");


const Products = () => {

    const dispatch = useDispatch();
    const searchQuery = useSelector((state) => state.search.query.toLowerCase());

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [sortOption, setSortOption] = useState('latest');

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/products/getAllProducts", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {throw new Error("Failed to fetch products");}

            const data = await response.json();
            if(!data || !data.products || data.products.length === 0) {
                console.error("No products found");
                return [];
            }
            setProducts(data.products);

        } catch (error) {
            console.error("Error fetching products:", error);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
   
           let filtered = [...products];
           const query = searchQuery.trim().toLowerCase();
           console.log("Search Query:", query);
   
           if (searchQuery) {
                   filtered = products.filter((product) => {
                   const productName = product.productName || '';
                   const productDescription = product.productDescription || '' ;
                   const productCategory = product.category || '';
                   
                   const isMatch = productName.toLowerCase().includes(query) ||
                                   productDescription.toLowerCase().includes(query)
                                   || productCategory.toLowerCase().includes(query);
                   return isMatch;
               });
   
               setFilteredProducts(filtered);
           }
           else {
               setFilteredProducts(products);
           }   
   
           if (sortOption === 'latest') {
               filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
           }   
           else if (sortOption === 'priceLowHigh') {
               filtered.sort((a, b) => a.price - b.price);
           }
           else if (sortOption === 'priceHighLow') {
               filtered.sort((a, b) => b.price - a.price);
           }
           
           setFilteredProducts(filtered);
           
       }, [searchQuery, products, sortOption]);

    if (loading) {
        return (
            <ProductGridShimmer count={10} />
        )
    }

  return (
    <div className='w-full'>
        <div className="w-full  mx-auto p-4  shadow-lg">
            <div>
                <div className='flex flex-col items-start w-full mb-3 px-1'>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4 ml-1">All Products</h2>
                    <div className="px-1 flex justify-end mb-4 ">
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="px-3 py-2 border bg-white border-gray-300 rounded-md focus:outline-none"
                        >
                            <option value="latest">Latest</option>
                            <option value="priceLowHigh">Price: Low to High</option>
                            <option value="priceHighLow">Price: High to Low</option>
                        </select>
                    </div>
                    <div className="flex  items-start w-full">
                                        {
                                            searchQuery && (
                                                <div className="flex flex-col w-full mb-3 px-1">
                                                <div className='flex flex-row'>
                                                    <h2 className=" text-xl text-gray-700 font-semibold text-left mb-3">
                                                    Search Results for: <span className="text-green-600">{searchQuery}</span>
                                                    </h2>
                                                    <p className="px-1 text-xl text-gray-500 text-left mb-3 ml-1">
                                                        {filteredProducts.length} products found
                                                    </p>
                                                </div>
                                                <button 
                                                    className="w-fit px-2 py-0.5 bg-white text-gray-700 rounded
                                                    hover:bg-gray-100 transition-colors cursor-pointer"
                                                    onClick={() => {
                                                        setFilteredProducts(products);
                                                        dispatch(setSearchQuery(''));
                                                        }
                                                    }
                                                >
                                                    Clear Search
                                                </button>
                                                </div>
                                            )
                                        }
                                    </div>
                </div>

            <div className="mb-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {
                    (searchQuery || filteredProducts > 0) ? (
                        filteredProducts.map((item) => (
                            <div key={item.id} className="flex justify-center p-1">
                                <ProductCard product={item} />
                            </div>
                        ))
                    ) : (
                        products.map((item) => (
                            <div key={item.id} className="flex justify-center p-1">
                                <ProductCard product={item} />
                            </div>
                        ))
                    )
                }
                
            </div>
            </div>
        </div>
    </div>
  )
}

export default Products