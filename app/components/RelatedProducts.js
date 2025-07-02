'use client'
import React from 'react'
import {feedData} from "@/app/utils/constants";
import ProductCard from '@/app/components/ProductCard';

const RelatedProducts = ({id}) => {

    // Get random suggestions for related products
    const suggestions = feedData.filter(item => item.id !== parseInt(id))
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-900
      ">Similar Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {suggestions.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts