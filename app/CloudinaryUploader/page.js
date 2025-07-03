"use client";

import { useState } from "react";

export default function CloudinaryUploader({ onUpload }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");
  const [link, setLink] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "upload_preset",
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
    );

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    setUploading(false);

    if (data.secure_url) {
      setPreview(data.secure_url);
        setLink(data.secure_url);
      onUpload?.(data.secure_url); // ⬅️ pass back image URL
    } else {
      console.error("Upload failed:", data);
    }
  };

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" onChange={handleUpload} />
      {uploading && <p>Uploading...</p>}
      {preview && (
        <img
          src={preview}
          alt="Uploaded preview"
          className="w-32 h-32 object-cover rounded"
        />
      )}

        {link && (
            <div className="mt-2">
            <p>Image URL:</p>
            <input
                type="text"
                value={link}
                readOnly
                className="w-full p-2 border rounded"
            />
            </div>
        )}
    </div>
  );
}
