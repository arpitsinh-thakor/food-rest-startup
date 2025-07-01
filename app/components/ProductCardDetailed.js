'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import {
  addItemToCart,
  decrementItemQuantity,
  increaseItemQuantity,
  removeItemFromCart,
} from '../store/features/cartSlice';

const ProductCardDetailed = ({ product }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const {
    id,
    productName,
    productImages,
    price,
    description,
    category,
    quantity,
    weight,
    selfLife,
    discountPercent,
    isNew,
  } = product;

  const [addedToCart, setAddedToCart] = useState(false);
  const [cartQuantity, setCartQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const originalPrice = discountPercent
    ? (price / (1 - discountPercent / 100)).toFixed(2)
    : null;

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto transition-all duration-300 hover:shadow-2xl">
        
        {/* === Product Images === */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Side Thumbnails */}
          <div className="flex md:flex-col gap-2">
            {productImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-24 h-28 border-2 rounded-md overflow-hidden cursor-pointer ${
                  activeImageIndex === idx ? 'border-blue-600' : 'border-gray-300'
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative w-full h-72 md:h-[400px] overflow-hidden rounded-xl">
            <Image
              src={productImages[activeImageIndex]}
              alt={productName}
              fill
              className="object-cover rounded-xl"
              sizes="(max-width: 800px) 100vw, 50vw"
              loading="lazy"
            />
            {isNew && (
              <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                NEW
              </span>
            )}
            {discountPercent && (
              <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                {discountPercent}% OFF
              </span>
            )}
          </div>
        </div>

        {/* === Product Details === */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">{productName}</h2>

            {/* Pricing & Cart */}
            <div className="flex items-start justify-between bg-gray-50 p-4 rounded-xl mb-4 shadow-sm">
              <div>
                <p className="text-sm text-gray-500">Price:</p>
                {discountPercent ? (
                  <>
                    <p className="text-gray-500 line-through text-sm">₹{originalPrice}</p>
                    <p className="text-xl font-bold text-red-600">₹{price}</p>
                  </>
                ) : (
                  <p className="text-xl font-bold text-gray-800">₹{price}</p>
                )}
              </div>

              {/* Cart Logic */}
              <div className="flex flex-col gap-2 w-full sm:w-auto sm:min-w-[140px] text-sm">
                {addedToCart ? (
                  <>
                    <div className="flex items-center gap-2">
                      <button
                        className="flex-1 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition cursor-pointer"
                        onClick={() => {
                          if (cartQuantity > 1) {
                            setCartQuantity(cartQuantity - 1);
                            dispatch(decrementItemQuantity(id));
                            toast.success(`${productName} quantity decreased to ${cartQuantity - 1}`);
                          } else {
                            dispatch(removeItemFromCart(id));
                            setAddedToCart(false);
                            setCartQuantity(1);
                            toast.error(`${productName} removed from cart.`);
                          }
                        }}
                      >
                        −
                      </button>
                      <span className="px-2 font-semibold">{cartQuantity}</span>
                      <button
                        className="flex-1 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition cursor-pointer"
                        onClick={() => {
                          if (cartQuantity < quantity) {
                            dispatch(increaseItemQuantity(id));
                            setCartQuantity(cartQuantity + 1);
                            toast.success(`${productName} quantity increased to ${cartQuantity + 1}`);
                          } else {
                            toast.error(`Cannot add more than stock (${quantity})`);
                          }
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="bg-green-600 text-white py-1.5 rounded hover:bg-green-700 transition cursor-pointer"
                      onClick={() => {
                        setAddedToCart(false);
                        setCartQuantity(1);
                        router.push('/cart');
                      }}
                    >
                      Buy Now
                    </button>
                  </>
                ) : (
                  <button
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium cursor-pointer"
                    onClick={() => {
                      dispatch(addItemToCart({ ...product, cartQuantity: 1 }));
                      setAddedToCart(true);
                      setCartQuantity(1);
                      toast.success(`${productName} added to cart!`);
                    }}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-3 leading-relaxed">{description}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <p><span className="font-semibold">Category:</span> {category}</p>
              <p><span className="font-semibold">Available:</span> {quantity}</p>
              <p><span className="font-semibold">Weight:</span> {weight}g</p>
              <p><span className="font-semibold">Shelf Life:</span> {selfLife} days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardDetailed;
