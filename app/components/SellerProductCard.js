'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import EditProduct from './EditProduct';
import ProductForm from './ProductForm';
import {toast} from 'react-hot-toast';

const SellerProductCard = ({ product, onSuccess }) => {
  const {
    productName,
    productImages,
    price,
    category,
    quantity,
  } = product;

  const [isEditing, setIsEditing] = useState(false);
  const [isAvailable, setIsAvailable] = useState(product.isAvailable); 

  const handleDelete = async () => {
    try {
      const response = await fetch('/api/products/deleteProduct', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: product._id }),
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      const data = await response.json();
      // console.log(data.message);
      toast.success('Product deleted successfully');
      onSuccess(); // Call the onSuccess callback to refresh the product list
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  }

  const handleAvailabilityChange = async () => {
    try {
      const response = await fetch('/api/products/updateAvailability', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: product._id, isAvailable: !isAvailable }),
      });

      if (!response.ok) {
        throw new Error('Failed to update availability');
      }

      const data = await response.json();
      setIsAvailable(data.isAvailable);
      toast.success(`Product is now ${data.isAvailable ? 'available' : 'unavailable'}`);
    } catch (error) {
      console.error('Error updating availability:', error);
      toast.error('Failed to update availability');
    }
  }

  return (
    <div>
      {isEditing ? (
        <ProductForm
          initialProduct={product}
          onSuccess={() => {
            setIsEditing(false);
            onSuccess();
          }}
          onCancel={() => setIsEditing(false)}
         />
      ) : (
        <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition flex flex-col md:flex-row items-center justify-between gap-4">
             
             {/* Left: Image + Info */}
            <div className="flex items-center gap-4 flex-grow w-full">
            <Image
              src={productImages[0]}
              alt={productName}
              width={100}
              height={100}
              className="rounded-lg object-cover border border-gray-200"
            />
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-gray-800">{productName}</h3>
              <p className="text-sm text-gray-600">Category: <span className="font-medium">{category}</span></p>
              <p className="text-sm text-gray-600">Price: <span className="text-green-700 font-semibold">₹{price}</span></p>
              <p className="text-sm text-gray-600">Stock: <span className="font-semibold">{quantity}</span></p>
            </div>
          </div>

          {/* Right: Toggle + Buttons */}
          <div className="flex flex-col items-end gap-2 w-full md:w-auto">
            {/* Toggle Switch */}
            <div className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg shadow-sm bg-white hover:shadow-md transition cursor-pointer w-fit">
            <span className="text-sm font-medium text-gray-700">
              {isAvailable ? 'Available' : 'Unavailable'}
            </span>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={() => handleAvailabilityChange()}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition-colors duration-300"></div>
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transform peer-checked:translate-x-5 transition-transform duration-300" />
            </label>
          </div>


            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 w-32 transition cursor-pointer"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete()}
              className="bg-red-500 text-white px-4 py-1.5 rounded-md hover:bg-red-600 w-32 transition cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerProductCard;
