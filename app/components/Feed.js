'use client'
import React from 'react'
import ProductCard from './ProductCard';

const {feedData} =  require("../utils/constants");

const Feed = ({showOrderSummary}) => {
  return (
    // bg-[#ff9a56]
    <div className="p-2">
        <div>
            <h1 className="px-4 text-3xl text-gray-900 font-bold text-left mt-5 mb-5 ml-1"
                >Our Products</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1">
                {
                    feedData.map((item) => (
                        <div key={item.id}  className="flex justify-center p-1">
                        <ProductCard product = {item} showOrderSummary = {showOrderSummary}/>
                        </div>
                    ))
                }
            </div>
        </div>
            
    </div>
  )
}

export default Feed