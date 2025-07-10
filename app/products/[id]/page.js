'use client'
import ProductCardDetailed from '@/app/components/ProductCardDetailed'
import React, { use, useEffect, useState } from 'react'

import {feedData} from "@/app/utils/constants";
import RelatedProducts from '@/app/components/SimilarProducts';
import { set } from 'mongoose';
import Loader from '@/app/components/Shimmers/Loader';

const ProductDetailedPage =  ({params}) => {

  const {id} = use(params);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fetchProduct = async () => {
    setLoading(true);
    if (!id) {
      console.error("Product ID is not provided");
      return;
    }
    try {
      const response = await fetch(`/api/products/getProduct?id=${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }

      const data = await response.json();
      if (!data || !data.product) {
        console.error("No product found");
        return null;
      }
      
      setProduct(data.product);

    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader msg={"Loading Product......"}/>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      {
        product ? (
            <>
              <ProductCardDetailed product={product} />
              <RelatedProducts category={product.category} />
            </>
        ) : (
          <p className="text-center text-gray-500">Loading product details...</p>
        )
      }
    </div> 
  )
}

export default ProductDetailedPage