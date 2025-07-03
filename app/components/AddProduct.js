'use client';

import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Camera, } from 'lucide-react';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import {toast} from 'react-hot-toast';

const AddProduct = ({ onSuccess }) => {
  // Get userId from Redux store
  const user = useSelector((state) => state.user);
  const userId = user?.user?.id || '';

  const [productImages, setProductImages] = useState([null, null, null, null]);
  const fileInputs = useRef([null, null, null, null]);

  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [weight, setWeight] = useState('');
  const [selfLife, setSelfLife] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [error, setError] = useState('');

  const handleImageClick = (index) => {
    if (fileInputs.current[index]) {
      fileInputs.current[index].click();
    }
  };

  const handleImageChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const updatedImages = [...productImages];
      updatedImages[index] = file;
      setProductImages(updatedImages);
    }
  };

  const checkAllFields = () => {
    return (
      productName &&
      productImages.some((img) => img !== null) &&
      category &&
      description &&
      quantity &&
      price &&
      weight &&
      selfLife
    );
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!checkAllFields()) {
      setError('All fields including at least one image are required.');
      return;
    }

    const productImagesUrls = createImageUrls(productImages);

    const formData = new FormData();

    formData.append('userId', userId); // Append userId to formData
    formData.append('productName', productName);

    const imageUrls = await Promise.all(productImagesUrls);
    imageUrls.forEach((url, index) => {
      if (url) {
        formData.append(`productImages[${index}]`, url);
      }
    });

    formData.append('category', category);
    formData.append('description', description);
    formData.append('quantity', quantity);
    formData.append('price', price);
    formData.append('weight', weight);
    formData.append('selfLife', selfLife);
    if (discountPercent) formData.append('discountPercent', discountPercent);
    formData.append('isNewProduct', isNewProduct);

    try {
      const res = await axios.post('/api/seller/add-product', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.status === 201) {

        toast.success('Product added successfully!');
        
        if (onSuccess) onSuccess(); 

        // Reset fields
        setProductName('');
        setProductImages([null, null, null, null]);
        setCategory('');
        setDescription('');
        setQuantity('');
        setPrice('');
        setWeight('');
        setSelfLife('');
        setDiscountPercent('');
        setIsNewProduct(false);
        setError('');

      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message);
    }
  };

  const createImageUrls = (images) => {
    //upload to cloudinary and return the URLs
    return images.map((img) => {
      if (img) {
        const formData = new FormData();
        formData.append('file', img);
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        return axios.post(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`, formData)
          .then(response => response.data.secure_url)
          .catch(error => {
            console.error('Image upload failed:', error);
            return null;
          });
      }
      return null;
    })
  }



  return (
    <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">Add Product</h2>
      <form onSubmit={handleAddProduct} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="font-medium">Product Name</label>
          <input
            type="text"
            placeholder='Enter product name'
            className="w-full p-2 border rounded bg-gray-50"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        {/* Image Uploads */}
        <div>
            <label className="font-medium">Upload Product Images {'(Max 4)'}</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                {productImages.map((img, index) => (
                <div
                    key={index}
                    className="relative w-full h-28 border-2 border-dashed border-gray-400 rounded-md flex items-center justify-center cursor-pointer hover:border-blue-500 group"
                    onClick={() => handleImageClick(index)}
                >
                    {img ? (
                    <>
                        <Image
                        src={URL.createObjectURL(img)}
                        alt={`Product Image ${index + 1}`}
                        className="w-full h-full object-cover rounded-md"
                        width={112}
                        height={112}
                        />
                        {/* ❌ Delete Icon */}
                        <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent triggering file input
                            const updatedImages = [...productImages];
                            updatedImages[index] = null;
                            setProductImages(updatedImages);
                        }}
                        className="absolute top-1 right-1 bg-white rounded-full shadow text-red-500 hover:text-red-700 font-bold w-6 h-6 flex items-center justify-center z-10"
                        title="Remove Image"
                        >
                        ×
                        </button>
                    </>
                    ) : (
                    <span className="text-2xl text-gray-400">
                        <Camera className="w-6 h-6" />
                    </span>
                    )}

                    <input
                    type="file"
                    accept="image/*"
                    ref={(el) => (fileInputs.current[index] = el)}
                    onChange={(e) => handleImageChange(index, e)}
                    className="hidden"
                    />
                </div>
                ))}
            </div>
            </div>
        {/* Category */}
        <div>
          <label className="font-medium">Category</label>
          <select
            className="w-full p-2 border rounded bg-gray-50"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="" disabled>Select Category</option>
            <option value="snacks">Snacks</option>
            <option value="fruits">Fruits</option>
            <option value="vegetables">Vegetables</option>
            <option value="dairy">Dairy</option>
            <option value="drinks">Drinks</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="font-medium">Description</label>
          <textarea
            className="w-full p-2 border rounded bg-gray-50"
            placeholder="Enter product description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            required
          />
        </div>

        {/* Quantity & Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Quantity</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder='Enter quantity'
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min={1}
              required
            />
          </div>
          <div>
            <label className="font-medium">Price (₹)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder='Enter price'
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min={1}
              required
            />
          </div>
        </div>

        {/* Weight & Shelf Life */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Weight (g)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder='Enter weight'
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min={1}
              required
            />
          </div>
          <div>
            <label className="font-medium">Shelf Life (days)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
                placeholder='Enter shelf life'
              value={selfLife}
              onChange={(e) => setSelfLife(e.target.value)}
              min={1}
              required
            />
          </div>
        </div>

        {/* Discount & Is New */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Discount (%)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder='Enter discount percentage'
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              min={0}
              max={100}
            />
          </div>
          <div>
            <label className="font-medium">Is New Product?</label>
            <select
              className="w-full p-2 border rounded bg-gray-50"
              placeholder='Is this a new product?'
              value={isNewProduct}
              onChange={(e) => setIsNewProduct(e.target.value === 'true')}
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 font-semibold cursor-pointer"
        >
          Add Product
        </button>

        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </form>
    </div>
  );
};

export default AddProduct;
