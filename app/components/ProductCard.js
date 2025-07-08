'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {toast  } from 'react-hot-toast';
import OrderSummaryPopup from './OrderSummaryPopup';

import {useSelector, useDispatch}  from 'react-redux';
import { addItemToCart, decrementItemQuantity, increaseItemQuantity, removeItemFromCart, selectCartItem } from '../store/features/cartSlice';
import { ShoppingCartIcon } from 'lucide-react';

const ProductCard = ({ product, showOrderSummary }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const {
    id,
    productName,
    productImages,
    price,
    isNewProduct,
    discountPercentage,
    quantity,
  } = product;

  const cartQuantity = useSelector((state) => 
                          state.cart?.items?.find((item) => item.id === id)?.cartQuantity || 0);
  const addedToCart = cartQuantity > 0; 

  const discountedPrice = discountPercentage
    ? (price / (1 - discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <div
  className="bg-white rounded-xl p-1.5 flex flex-col w-full h-full
              border-1 border-transparent
             hover:border-black
             transition-all duration-300
             hover:shadow-black
              hover:shadow-md
             shadow-sm shadow-gray-300
              hover:scale-102
  "
>
      <div
        className="relative  h-48 md:h-52 lg:h-60 
        group hover:cursor-pointer"
        onClick={() => router.push(`/products/${id}`)}
      >
        <Image
          src={productImages[0]}
          alt={productName}
          fill
          className="rounded-lg object-cover"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg opacity-0 group-hover:opacity-70 transition-opacity duration-300 flex items-center justify-center">
          <p className="text-white text-sm font-medium">For more details... Click here</p>
        </div>

        {isNewProduct && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded shadow">
            NEW
          </span>
        )}
        {discountPercentage && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded shadow">
            {discountPercentage}% OFF
          </span>
        )}
      </div>

      {/* Product name */}
      <h2
        className="font-semibold text-lg text-gray-800 mt-3 mb-2 truncate
                   hover:font-bold transition-all duration-200"
        title={productName}
      >
        {productName}
      </h2>

      {/* Price + Cart in a horizontal layout */}
      <div className="flex items-center justify-between px-2 py-2 gap-1 bg-gray-100 rounded-lg ">
        {/* Price */}
        <div className="flex flex-col"> 
          <p className="text-gray-700 text-sm">Price:</p>
          {discountPercentage ? (
            <>
              <span className="text-gray-500 line-through text-sm">
                ₹{discountedPrice}
              </span>
              <span className="text-red-600 font-bold text-lg">₹{price}</span>
            </>
          ) : (
            <span className="text-gray-900 font-bold text-lg">₹{price}</span>
          )}
        </div>

        {/* Cart Actions */}
        <div className="flex flex-col items-center justify-between gap-0.5 min-w-[90px] ">
          {addedToCart ? (
            <>
              <div className="flex  items-center gap-1 w-full">
                <button
                  className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600 transition hover:cursor-pointer"
                  onClick={() => {
                    if (cartQuantity > 1) {
                      dispatch(decrementItemQuantity(id));
                      if (window.location.pathname === '/') showOrderSummary();
                    } else {
                      dispatch(removeItemFromCart(id));
                      toast.error(`${productName} removed from cart!`);
                    }
                  }}
                >
                  −
                </button>
                <span className="font-semibold text-gray-800">{cartQuantity}</span>
                <button
                  className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600 transition hover:cursor-pointer"
                 onClick={() => {
                    if (cartQuantity < quantity) {
                      dispatch(increaseItemQuantity(id));
                      if (window.location.pathname === '/') showOrderSummary();
                    } else {
                      toast.error(`Maximum available quantity reached for ${productName}`);
                    }
                  }}

                >
                  +
                </button>
              </div>
            </>
          ) : (
            <button
                className="w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600 transition text-sm hover:cursor-pointer"
                onClick={() => {
                  dispatch(addItemToCart({ ...product, cartQuantity: 1 }));
                  toast.success(`${productName} added to cart!`);
                  if (window.location.pathname === '/') showOrderSummary();
                }}
            >
              <div>
                <ShoppingCartIcon className="inline mr-1 text-white" />
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
    
  );
};

export default ProductCard;