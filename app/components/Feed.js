'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard';
import ProductGridShimmer from './Shimmers/ProductGridShimmer';

const {feedData} =  require("../utils/constants");

const Feed = ({showOrderSummary}) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Function to handle fetching products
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
            return [];
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <ProductGridShimmer count={10} />
        )
    }

  return (
    // bg-[#ff9a56]
    <div className="p-2 w-full">
        <div>
            <h1 className="px-1 text-3xl text-gray-900 font-bold text-left mt-5 mb-5 ml-1"
                >Our Products</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1">
                {   
                    products.length > 0 ?
                    products.map((item) => (
                        <div key={item.id}  className="flex justify-center p-1">
                        <ProductCard product = {item} showOrderSummary = {showOrderSummary}/>
                        </div>
                    )): (
                        <>
                        </>
                    )
                }
            </div>
        </div>
            
    </div>
  )
}

export default Feed