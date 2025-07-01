'use client'
import React from 'react'
import ProductCard from '../components/ProductCard';

const {feedData} =  require("../utils/constants");


const Products = () => {
  return (
    <div>
        <div className=" mx-auto p-4  shadow-lg">
            <div>
                <h1 className="px-4 text-3xl text-gray-900 font-bold text-left mt-5 mb-7 ml-1"
                >All Products</h1>
            <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {
                    feedData.map((item) => (
                        <div key={item.id}  className="flex justify-center">
                            <ProductCard product = {item} />
                        </div>
                    ))
                }
            </div>
            </div>
        </div>
    </div>
  )
}

export default Products