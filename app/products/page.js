'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import ProductGridShimmer from '../components/Shimmers/ProductGridShimmer';

const {feedData} =  require("../utils/constants");


const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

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

    if (loading) {
        return (
            <ProductGridShimmer count={10} />
        )
    }

  return (
    <div className='w-full'>
        <div className="w-full  mx-auto p-4  shadow-lg">
            <div>
                <h1 className="px-4 text-3xl text-gray-900 font-bold text-left mt-5 mb-7 ml-1"
                >All Products</h1>
            <div className="mb-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {
                    products.length > 0 ?
                    products.map((item) => (
                        <div key={item.id} className="flex justify-center p-1">
                            <ProductCard product={item} />
                        </div>
                    )) : (
                        <p className="text-center text-gray-500">No products available</p>
                    )
                }
            </div>
            </div>
        </div>
    </div>
  )
}

export default Products