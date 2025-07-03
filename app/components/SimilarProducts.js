'use client'
import React, { useEffect } from 'react'
import ProductCard from '@/app/components/ProductCard';

const SimilarProducts = ({category}) => {
    const [similarProducts, setSimilarProducts] = React.useState([]);

    // Function to fetch similar products based on category
    const fetchSimilarProducts = async () => {
        try {
            const response = await fetch(`/api/products/getSimilarProducts?category=${category}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Failed to fetch similar products");
            }

            const data = await response.json();
            if (data && data.products) {
                setSimilarProducts(data.products);
            } else {
                console.error("No similar products found");
            }
        } catch (error) {
            console.error("Error fetching similar products:", error);
        }
    };

    useEffect(() => {
        fetchSimilarProducts();
    }, [category]);

    return (
        <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-900
      ">Similar Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {similarProducts && similarProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
    );
}

export default SimilarProducts