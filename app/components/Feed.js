'use client'
import React from 'react'
import ProductCard from './ProductCard';

const {feedData} =  require("../utils/constants");

const Feed = () => {
  return (
    // bg-[#ff9a56]
    <div className="p-2">
        <div>
            <h1 className="px-4 text-3xl font-bold text-left mb-4 border-b-1 border-gray-100">Explore Our Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
                {
                    feedData.map((item) => (
                        <div key={item.id}  className="flex justify-center p-1">
                            <ProductCard product = {item} />
                        </div>
                    ))
                }
            </div>
        </div>
            
    </div>
  )
}

export default Feed