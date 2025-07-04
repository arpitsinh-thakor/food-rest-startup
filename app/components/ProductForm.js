"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import axios from "axios";

const ProductForm = ({ onSuccess, initialProduct = null }) => {
  const isEdit = !!initialProduct;
  const user = useSelector((state) => state.user);
  const userId = user?.user?.id || "";

  const [productImages, setProductImages] = useState(()=>{
    const existingImages = initialProduct?.productImages || [];
    const paddedImages = [...existingImages]
    while (paddedImages.length < 4) { paddedImages.push(null); }
    return paddedImages;
  });
  const fileInputs = useRef([null, null, null, null]);

  const [productName, setProductName] = useState(
    initialProduct?.productName || ""
  );
  const [category, setCategory] = useState(initialProduct?.category || "");
  const [description, setDescription] = useState(
    initialProduct?.description || ""
  );
  const [quantity, setQuantity] = useState(initialProduct?.quantity || "");
  const [price, setPrice] = useState(initialProduct?.price || "");
  const [weight, setWeight] = useState(initialProduct?.weight || "");
  const [selfLife, setSelfLife] = useState(initialProduct?.selfLife || "");
  const [discountPercentage, setDiscountPercentage] = useState(
    initialProduct?.discountPercentage || ""
  );
  const [isNewProduct, setIsNewProduct] = useState(
    initialProduct?.isNewProduct || false
  );
  const [error, setError] = useState("");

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

  const createImageUrls = (images) => {
    return images.map((img) => {
      if (!img) return null;
      if (typeof img === "string") return Promise.resolve(img);

      const formData = new FormData();
      formData.append("file", img);
      formData.append(
        "upload_preset",
        process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
      );
      return axios
        .post(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`,
          formData
        )
        .then((res) => res.data.secure_url)
        .catch(() => null);
    });
  };

  const handleAddOrEditProduct = async (e) => {
    e.preventDefault();
    if (!checkAllFields()) {
      setError("All fields including at least one image are required.");
      return;
    }

    const imageUrls = await Promise.all(createImageUrls(productImages));

    const formData = new FormData();
    if(isEdit) formData.append("_id", initialProduct._id);
    formData.append("userId", userId);
    formData.append("productName", productName);
    imageUrls.forEach((url, index) => {
      if (url) {
        formData.append(`productImages[${index}]`, url);
      }
    });
    formData.append("category", category);
    formData.append("description", description);
    formData.append("quantity", quantity);
    formData.append("price", price);
    formData.append("weight", weight);
    formData.append("selfLife", selfLife);
    if (discountPercentage) formData.append("discountPercentage", discountPercentage);
    formData.append("isNewProduct", isNewProduct);

    try {
      const res = isEdit
        ? await axios.put(
            `/api/products/editProduct`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          )
        : await axios.post("/api/seller/addProduct", formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });

      if (res.status === 200 || res.status === 201) {
        toast.success(`Product ${isEdit ? "updated" : "added"} successfully!`);
        if (onSuccess) onSuccess();
        resetForm();
      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message);
    }
  };

    const resetForm = () => {
        setProductImages([null, null, null, null]);
        setProductName("");
        setCategory("");
        setDescription("");
        setQuantity("");
        setPrice("");
        setWeight("");
        setSelfLife("");
        setDiscountPercentage("");
        setIsNewProduct(false);
        setError("");
        fileInputs.current.forEach((input) => {
          if (input) input.value = null;
        });
    };

  return (
    <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">
        {isEdit ? "Edit" : "Add"} Product
      </h2>
      <form onSubmit={handleAddOrEditProduct} className="space-y-4">
        <div>
          <label className="font-medium">Product Name</label>
          <input
            type="text"
            className="w-full p-2 border rounded bg-gray-50"
            placeholder="Enter product name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">
            Upload Product Images {"(Max 4)"}
          </label>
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
                      src={
                        typeof img === "string" ? img : URL.createObjectURL(img)
                      }
                      alt={`Product Image ${index + 1}`}
                      className="w-full h-full object-cover rounded-md"
                      width={112}
                      height={112}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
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

        <div>
          <label className="font-medium">Category</label>
          <select
            className="w-full p-2 border rounded bg-gray-50"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Category
            </option>
            <option value="snacks">Snacks</option>
            <option value="fruits">Fruits</option>
            <option value="vegetables">Vegetables</option>
            <option value="dairy">Dairy</option>
            <option value="drinks">Drinks</option>
          </select>
        </div>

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

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Quantity</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder="Enter quantity"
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
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min={1}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Weight (g)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder="Enter weight in grams"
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
              placeholder="Enter shelf life in days"
              value={selfLife}
              onChange={(e) => setSelfLife(e.target.value)}
              min={1}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Discount (%)</label>
            <input
              type="number"
              className="w-full p-2 border rounded bg-gray-50"
              placeholder="Enter discount percentage"
              value={discountPercentage}
              onChange={(e) => setDiscountPercentage(e.target.value)}
              min={0}
              max={100}
            />
          </div>
          <div>
            <label className="font-medium">Is New Product?</label>
            <select
              className="w-full p-2 border rounded bg-gray-50"
              value={isNewProduct}
              onChange={(e) => setIsNewProduct(e.target.value === "true")}
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 font-semibold cursor-pointer"
        >
          {isEdit ? "Update Product" : "Add Product"}
        </button>

        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </form>
    </div>
  );
};

export default ProductForm;
