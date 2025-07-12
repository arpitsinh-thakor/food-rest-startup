'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import axios from 'axios';
import Carousel from '@/app/components/Carousel';

const CarouselAdmin = () => {
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Fetch existing images
  const fetchImages = async () => {
    const res = await fetch('/api/public/carousel');
    const data = await res.json();
    setImages(data.images || []);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const createImageURLData = async (image) => {
    if(!image) return null;

    const formData = new FormData();
    formData.append('file', image);
    formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);

    const data = axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`,
      formData, 
        {
            headers: {
            'Content-Type': 'multipart/form-data',
            },
        }
    )
    .then(response => response.data)
    .catch(error => {
      return null;
    });
    if (!data) return null;

    return data.then((data) => ({
      public_id: data.public_id,
       url: data.secure_url,
    }));
  }

  const handleUpload = async () => {
    if (!file) return;  

    const imageData = await createImageURLData(file);
    if (!imageData) {
      alert('Image upload failed');
        return;
    }

    setUploading(true);
    const res = await fetch('/api/admin/uploadCarousel', {
      method: 'POST',
      body: JSON.stringify(imageData),
    });

    setUploading(false);
    if (res.ok) {
      setFile(null);
      await fetchImages();
      alert('Image uploaded!');
    } else {
      alert('Upload failed');
    }
  };

  const handleDelete = async (public_id) => {
    const confirm = window.confirm('Delete this image?');
    if (!confirm) return;

    const res = await fetch('/api/admin/deleteCarousel', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ public_id }),
    });

    if (res.ok) {
      fetchImages();
    } else {
      alert('Failed to delete');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Manage Carousel</h1>

      {/* Upload Section */}
      <div className="flex items-center gap-4 mb-6">
        <input
          type="file"
          accept="image/*"
            className="border rounded p-2"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button
          onClick={handleUpload}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          disabled={!file || uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Image'}
        </button>
      </div>

      {/* Carousel Images Preview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img._id} className="relative border rounded overflow-hidden">
            <Image
              src={img.url}
              alt="carousel"
              width={300}
              height={200}
              className="object-cover w-full h-48"
            />
            <button
              onClick={() => handleDelete(img.public_id)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarouselAdmin;
